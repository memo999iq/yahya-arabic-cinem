const CURATED_ITEMS = require('./curatedCatalog');

const PROVIDER_NAME = 'المكتبة المنسّقة (Curated Direct)';

/**
 * تنسيق كائن البث بحيث يظهر اسم المصدر بوضوح في واجهة Stremio
 */
function formatStream(streamData) {
  const sourceLabel = streamData.source || PROVIDER_NAME;
  const quality = streamData.quality || 'HD';
  const note = streamData.note ? `\n${streamData.note}` : '';

  return {
    name: `${sourceLabel}\n${quality}`,
    title: `المصدر: ${sourceLabel} | الجودة: ${quality}${note}`,
    url: streamData.url,
    behaviorHints: {
      notWebReady: false
    }
  };
}

/**
 * جلب روابط البث من القائمة المنسّقة المحلية
 */
async function getStreams(type, id) {
  const [baseId, seasonStr, episodeStr] = id.split(':');
  const item = CURATED_ITEMS.find((entry) => entry.id === baseId && entry.type === type);

  if (!item) {
    return [];
  }

  if (type === 'movie') {
    return (item.directStreams || []).map(formatStream);
  }

  if (type === 'series' && seasonStr && episodeStr) {
    const season = Number(seasonStr);
    const episode = Number(episodeStr);
    const video = (item.videos || []).find(
      (v) => v.season === season && v.episode === episode
    );
    if (!video || !video.directStreams) {
      return [];
    }
    return video.directStreams.map(formatStream);
  }

  return [];
}

module.exports = {
  name: PROVIDER_NAME,
  getStreams
};
