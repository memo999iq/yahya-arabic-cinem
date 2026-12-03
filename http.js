const DEFAULT_TIMEOUT_MS = 8000;

/**
 * جلب بيانات JSON عبر HTTP مع مهلة زمنية ومعالجة الأخطاء
 * @param {string} url
 * @param {object} options
 * @param {number} timeoutMs
 * @returns {Promise<any>}
 */
async function fetchJsonWithTimeout(url, options = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'User-Agent': 'StremioArabicAddon/1.0',
        Accept: 'application/json',
        ...(options.headers || {})
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText} (${url})`);
    }

    return await response.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(`انتهت المهلة الزمنية (${timeoutMs}ms) للاتصال بالمصدر: ${url}`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  fetchJsonWithTimeout,
  DEFAULT_TIMEOUT_MS
};
