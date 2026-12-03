const manifest = {
  id: 'org.arabic.stremio.addon',
  version: '1.0.0',
  name: 'المكتبة العربية | Arabic Stremio',
  description:
    'إضافة عربية متكاملة للأفلام العربية، المسلسلات العربية، والأعمال المدبلجة للعربية (أنمي، كرتون، مسلسلات) مع دعم البحث ومصادر بث متعددة.',
  logo: 'https://archive.org/services/img/Ar-RissalaVostFr',
  resources: ['catalog', 'meta', 'stream'],
  types: ['movie', 'series'],
  idPrefixes: ['ar_'],
  catalogs: [
    {
      type: 'movie',
      id: 'arabic_movies',
      name: 'أفلام عربية',
      extra: [
        { name: 'search', isRequired: false },
        {
          name: 'genre',
          isRequired: false,
          options: ['تاريخي', 'دراما', 'كلاسيكي', 'وثائقي', 'عائلي']
        },
        { name: 'skip', isRequired: false }
      ]
    },
    {
      type: 'series',
      id: 'arabic_series',
      name: 'مسلسلات عربية',
      extra: [
        { name: 'search', isRequired: false },
        {
          name: 'genre',
          isRequired: false,
          options: ['تاريخي', 'دراما', 'كلاسيكي', 'وثائقي']
        },
        { name: 'skip', isRequired: false }
      ]
    },
    {
      type: 'series',
      id: 'arabic_dubbed',
      name: 'أعمال مدبلجة عربية',
      extra: [
        { name: 'search', isRequired: false },
        {
          name: 'genre',
          isRequired: false,
          options: ['أنمي', 'كرتون', 'مغامرات', 'خيال علمي', 'عائلي']
        },
        { name: 'skip', isRequired: false }
      ]
    }
  ]
};

module.exports = manifest;
