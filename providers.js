const curatedProvider = require('./curatedProvider');
const archiveOrgProvider = require('./archiveOrgProvider');

/**
 * قائمة المزوّدات المسجّلة لجلب روابط البث.
 * لإضافة مصدر جديد، أنشئ ملفاً يصدّر { name, getStreams(type, id) } وأضفه هنا.
 */
const STREAM_PROVIDERS = [curatedProvider, archiveOrgProvider];

/**
 * جلب روابط البث من جميع المصادر بالتوازي مع عزل الأخطاء (Promise.allSettled)
 * وإزالة الروابط المكررة مع الحفاظ على اسم المصدر لكل رابط.
 */
async function fetchAllStreams(type, id) {
  const results = await Promise.allSettled(
    STREAM_PROVIDERS.map(async (provider) => {
      try {
        return await provider.getStreams(type, id);
      } catch (err) {
        console.error(`[Provider Error] ${provider.name}:`, err.message);
        return [];
      }
    })
  );

  const seenUrls = new Set();
  const streams = [];

  for (const res of results) {
    if (res.status !== 'fulfilled' || !Array.isArray(res.value)) continue;
    for (const stream of res.value) {
      if (!stream || !stream.url || seenUrls.has(stream.url)) continue;
      seenUrls.add(stream.url);
      streams.push(stream);
    }
  }

  return streams;
}

module.exports = {
  STREAM_PROVIDERS,
  fetchAllStreams,
  archiveOrgProvider
};
