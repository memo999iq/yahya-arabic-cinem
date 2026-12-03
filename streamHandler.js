const { fetchAllStreams } = require('./providers');

/**
 * معالج البث (Stream): يجمع روابط المشاهدة من جميع المصادر مع توضيح اسم المصدر لكل نتيجة
 */
async function streamHandler({ type, id }) {
  try {
    const streams = await fetchAllStreams(type, id);
    return { streams };
  } catch (err) {
    console.error('[Stream Handler Error]:', err.message);
    return { streams: [] };
  }
}

module.exports = streamHandler;
