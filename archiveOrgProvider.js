const { fetchJsonWithTimeout } = require('./http');
const CURATED_ITEMS = require('./curatedCatalog');

const PROVIDER_NAME = 'Internet Archive (أرشيف الإنترنت)';
const ARCHIVE_SEARCH_URL = 'https://archive.org/advancedsearch.php';
const ARCHIVE_METADATA_URL = 'https://archive.org/metadata';

const PLAYABLE_FORMATS = new Set(['h.264', 'mpeg4', '512kb mpeg4', 'h.264 ia', 'ogg video']);
const PLAYABLE_EXTENSIONS = ['.mp4', '.m4v', '.mkv', '.ogv'];

// ذاكرة مؤقتة بسيطة لتسريع جلب بيانات الحلقات وتقليل الطلبات المتكررة
const metadataCache = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 دقائق

/**
 * جلب بيانات عنصر من Archive.org مع التخزين المؤقت
 */
async function fetchArchiveMetadata(identifier) {
  const cached = metadataCache.get(identifier);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const url = `${ARCHIVE_METADATA_URL}/${encodeURIComponent(identifier)}`;
  const data = await fetchJsonWithTimeout(url, {}, 8000);
  metadataCache.set(identifier, { data, timestamp: Date.now() });
  return data;
}

/**
 * استخراج الملفات القابلة للتشغيل مباشرة في Stremio
 */
function extractPlayableFiles(metaJson) {
  const files = Array.isArray(metaJson?.files) ? metaJson.files : [];
  return files
    .filter((file) => {
      if (!file || !file.name) return false;
      const lowerName = file.name.toLowerCase();
      const format = (file.format || '').toLowerCase();
      const hasValidExt = PLAYABLE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
      const hasValidFormat = PLAYABLE_FORMATS.has(format);
      const sizeBytes = Number(file.size || 0);
      return (hasValidExt || hasValidFormat) && sizeBytes > 100000;
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}

/**
 * البحث الديناميكي في أرشيف الإنترنت حسب الكتالوج أو كلمة البحث
 */
async function searchCatalog(catalogId, searchQuery = '', skip = 0) {
  let queryParts = ['mediatype:(movies)'];

  if (searchQuery && searchQuery.trim()) {
    const clean = searchQuery.trim().replace(/["()]/g, '');
    queryParts.push(`(title:(${clean}) OR subject:(${clean}) OR description:(${clean}))`);
  } else if (catalogId === 'arabic_movies') {
    queryParts.push('(subject:(arabic) OR language:(Arabic)) AND (title:(فيلم) OR subject:(movies))');
  } else if (catalogId === 'arabic_series') {
    queryParts.push('(subject:(arabic) OR language:(Arabic)) AND (title:(مسلسل) OR title:(سلسلة))');
  } else if (catalogId === 'arabic_dubbed') {
    queryParts.push('(title:(مدبلج) OR title:(كرتون) OR title:(انمي) OR subject:(arabic dub))');
  }

  const page = Math.floor(Number(skip || 0) / 20) + 1;
  const params = new URLSearchParams({
    q: queryParts.join(' AND '),
    'fl[]': 'identifier,title,description,year,subject',
    rows: '20',
    page: String(page),
    output: 'json'
  });

  const url = `${ARCHIVE_SEARCH_URL}?${params.toString()}`;
  const data = await fetchJsonWithTimeout(url, {}, 7000);
  const docs = data?.response?.docs || [];

  const isSeries = catalogId === 'arabic_series' || catalogId === 'arabic_dubbed';
  const idPrefix = isSeries ? 'ar_ias_' : 'ar_ia_';

  return docs.map((doc) => ({
    id: `${idPrefix}${doc.identifier}`,
    type: isSeries ? 'series' : 'movie',
    name: Array.isArray(doc.title) ? doc.title[0] : doc.title || doc.identifier,
    poster: `https://archive.org/services/img/${encodeURIComponent(doc.identifier)}`,
    description: Array.isArray(doc.description)
      ? doc.description[0]
      : doc.description || `متاح عبر ${PROVIDER_NAME}`,
    releaseInfo: doc.year ? String(doc.year) : undefined
  }));
}

/**
 * بناء كائن Meta لعنصر ديناميكي من أرشيف الإنترنت (بما في ذلك قائمة الحلقات)
 */
async function getMeta(type, id) {
  let identifier = null;
  if (id.startsWith('ar_ia_')) {
    identifier = id.slice('ar_ia_'.length);
  } else if (id.startsWith('ar_ias_')) {
    identifier = id.slice('ar_ias_'.length);
  } else {
    return null;
  }

  const metaJson = await fetchArchiveMetadata(identifier);
  const md = metaJson?.metadata || {};
  const playable = extractPlayableFiles(metaJson);

  const title = Array.isArray(md.title) ? md.title[0] : md.title || identifier;
  const description = Array.isArray(md.description)
    ? md.description[0]
    : md.description || `عمل متاح عبر ${PROVIDER_NAME}`;

  const meta = {
    id,
    type,
    name: title,
    poster: `https://archive.org/services/img/${encodeURIComponent(identifier)}`,
    background: `https://archive.org/services/img/${encodeURIComponent(identifier)}`,
    description,
    releaseInfo: md.year ? String(md.year) : undefined
  };

  if (type === 'series') {
    meta.videos = playable.map((file, idx) => {
      const ep = idx + 1;
      const cleanTitle = file.name.replace(/\.[^.]+$/, '');
      return {
        id: `${id}:1:${ep}`,
        title: cleanTitle || `الحلقة ${ep}`,
        season: 1,
        episode: ep,
        released: md.publicdate || new Date().toISOString()
      };
    });
  }

  return meta;
}

/**
 * جلب روابط البث الفعلية من Archive.org لعنصر منسّق أو ديناميكي
 */
async function getStreams(type, id) {
  const [baseId, seasonStr, episodeStr] = id.split(':');
  let identifier = null;

  if (baseId.startsWith('ar_ia_')) {
    identifier = baseId.slice('ar_ia_'.length);
  } else if (baseId.startsWith('ar_ias_')) {
    identifier = baseId.slice('ar_ias_'.length);
  } else {
    const curated = CURATED_ITEMS.find((item) => item.id === baseId);
    identifier = curated?.archiveId || null;
  }

  if (!identifier) {
    return [];
  }

  const metaJson = await fetchArchiveMetadata(identifier);
  const playable = extractPlayableFiles(metaJson);

  if (!playable.length) {
    return [];
  }

  if (type === 'movie') {
    // إرجاع أفضل ملفات الفيديو (بحد أقصى 3 جودات/صيغ مختلفة)
    return playable.slice(0, 3).map((file) => {
      const formatLabel = file.format || 'MP4';
      const sizeMb = file.size ? `${(Number(file.size) / (1024 * 1024)).toFixed(0)} MB` : '';
      return {
        name: `${PROVIDER_NAME}\n${formatLabel}`,
        title: `المصدر: ${PROVIDER_NAME}\nالملف: ${file.name}${sizeMb ? ` (${sizeMb})` : ''}`,
        url: `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(file.name)}`,
        behaviorHints: {
          notWebReady: !file.name.toLowerCase().endsWith('.mp4')
        }
      };
    });
  }

  if (type === 'series' && seasonStr && episodeStr) {
    const epIndex = Number(episodeStr) - 1;
    // محاولة مطابقة الحلقة بالرقم في اسم الملف أولاً، ثم بالترتيب
    const padded = String(episodeStr).padStart(2, '0');
    const matched =
      playable.find((f) => f.name.includes(padded) || f.name.includes(` ${episodeStr} `)) ||
      playable[epIndex];

    if (!matched) {
      return [];
    }

    const formatLabel = matched.format || 'MP4';
    const sizeMb = matched.size ? `${(Number(matched.size) / (1024 * 1024)).toFixed(0)} MB` : '';
    return [
      {
        name: `${PROVIDER_NAME}\n${formatLabel}`,
        title: `المصدر: ${PROVIDER_NAME}\nالحلقة ${episodeStr}: ${matched.name}${sizeMb ? ` (${sizeMb})` : ''}`,
        url: `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(matched.name)}`,
        behaviorHints: {
          notWebReady: !matched.name.toLowerCase().endsWith('.mp4')
        }
      }
    ];
  }

  return [];
}

module.exports = {
  name: PROVIDER_NAME,
  searchCatalog,
  getMeta,
  getStreams
};
