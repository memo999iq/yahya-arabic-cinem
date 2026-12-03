const CURATED_ITEMS = require('./curatedCatalog');
const { archiveOrgProvider } = require('./providers');

/**
 * معالج التفاصيل (Meta): يربط معرف العمل بصفحة التفاصيل وقائمة الحلقات (videos)
 */
async function metaHandler({ type, id }) {
  try {
    // 1. البحث في الكتالوج المنسّق
    const item = CURATED_ITEMS.find((entry) => entry.id === id && entry.type === type);
    if (item) {
      const meta = {
        id: item.id,
        type: item.type,
        name: item.name,
        poster: item.poster,
        background: item.background || item.poster,
        releaseInfo: item.releaseInfo,
        genres: item.genres,
        director: item.director,
        cast: item.cast,
        description: item.description
      };

      if (type === 'series') {
        if (Array.isArray(item.videos) && item.videos.length > 0) {
          meta.videos = item.videos.map((v) => ({
            id: v.id,
            title: v.title,
            season: v.season,
            episode: v.episode,
            released: v.released
          }));
        } else if (item.archiveId) {
          // جلب قائمة الحلقات تلقائياً من Archive.org إذا لم تكن معرّفة مسبقاً
          try {
            const dynamicMeta = await archiveOrgProvider.getMeta(type, `ar_ias_${item.archiveId}`);
            if (dynamicMeta && Array.isArray(dynamicMeta.videos)) {
              meta.videos = dynamicMeta.videos.map((v) => ({
                ...v,
                id: `${item.id}:${v.season}:${v.episode}`
              }));
            }
          } catch (err) {
            console.error('[Meta Dynamic Episodes Error]:', err.message);
          }
        }
      }

      return { meta };
    }

    // 2. العناصر الديناميكية من Archive.org
    if (id.startsWith('ar_ia_') || id.startsWith('ar_ias_')) {
      const dynamicMeta = await archiveOrgProvider.getMeta(type, id);
      return { meta: dynamicMeta };
    }

    return { meta: null };
  } catch (err) {
    console.error('[Meta Handler Error]:', err.message);
    return { meta: null };
  }
}

module.exports = metaHandler;
