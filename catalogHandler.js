const CURATED_ITEMS = require('./curatedCatalog');
const { archiveOrgProvider } = require('./providers');

/**
 * معالج الكتالوجات: يدعم الكتالوجات العربية الثلاثة مع البحث (search) والفلترة حسب التصنيف (genre)
 */
async function catalogHandler({ type, id, extra = {} }) {
  try {
    const search = (extra.search || '').trim().toLowerCase();
    const genre = (extra.genre || '').trim();
    const skip = Number(extra.skip || 0);

    // 1. تصفية العناصر المنسّقة المحلية
    let localMatches = CURATED_ITEMS.filter((item) => item.catalogId === id && item.type === type);

    if (genre) {
      localMatches = localMatches.filter(
        (item) => Array.isArray(item.genres) && item.genres.includes(genre)
      );
    }

    if (search) {
      localMatches = localMatches.filter(
        (item) =>
          item.name.toLowerCase().includes(search) ||
          (item.description && item.description.toLowerCase().includes(search))
      );
    }

    const metas = (skip === 0 ? localMatches : []).map((item) => ({
      id: item.id,
      type: item.type,
      name: item.name,
      poster: item.poster,
      genres: item.genres,
      description: item.description,
      releaseInfo: item.releaseInfo
    }));

    // 2. إثراء الكتالوج بنتائج ديناميكية من أرشيف الإنترنت (خصوصاً عند البحث أو التصفح)
    if (!genre) {
      try {
        const dynamicMetas = await archiveOrgProvider.searchCatalog(id, extra.search || '', skip);
        const existingIds = new Set(metas.map((m) => m.id));
        for (const dm of dynamicMetas) {
          if (!existingIds.has(dm.id)) {
            metas.push(dm);
          }
        }
      } catch (err) {
        console.error('[Catalog Dynamic Fetch Error]:', err.message);
      }
    }

    return { metas };
  } catch (err) {
    console.error('[Catalog Handler Error]:', err.message);
    return { metas: [] };
  }
}

module.exports = catalogHandler;
