/**
 * كتالوج عربي منسّق يضم أعمالاً عربية ومدبلجة بروابط ومعرفات متناسقة
 * المعرفات تبدأ بـ ar_ لربط الكتالوج بصفحات التفاصيل (meta) والبث (stream) مباشرة.
 */

const CURATED_ITEMS = [
  // ===================== أفلام عربية =====================
  {
    id: 'ar_mov_the_message',
    catalogId: 'arabic_movies',
    type: 'movie',
    name: 'الرسالة (The Message)',
    poster: 'https://archive.org/services/img/Ar-RissalaVostFr',
    background: 'https://archive.org/services/img/Ar-RissalaVostFr',
    releaseInfo: '1976',
    genres: ['تاريخي', 'دراما', 'كلاسيكي'],
    director: ['مصطفى العقاد'],
    cast: ['عبد الله غيث', 'منى واصف', 'أحمد مرعي'],
    description:
      'ملحمة سينمائية تاريخية من إخراج مصطفى العقاد تروي قصة بعثة النبي محمد صلى الله عليه وسلم وظهور الإسلام.',
    archiveId: 'Ar-RissalaVostFr',
    directStreams: [
      {
        source: 'Internet Archive (أرشيف الإنترنت)',
        quality: 'MP4',
        url: 'https://archive.org/download/themessagemoustaphaakkad/The%20Message.mp4',
        note: 'النسخة الإنجليزية الكاملة - رابط مباشر'
      }
    ]
  },
  {
    id: 'ar_mov_saladin_cartoon',
    catalogId: 'arabic_movies',
    type: 'movie',
    name: 'محمد الفاتح (فيلم كرتون عربي)',
    poster: 'https://archive.org/services/img/way2sona_20160428_1532',
    background: 'https://archive.org/services/img/way2sona_20160428_1532',
    releaseInfo: '2016',
    genres: ['تاريخي', 'عائلي'],
    description: 'فيلم رسوم متحركة عربي يروي قصة السلطان العثماني محمد الفاتح وفتح القسطنطينية.',
    archiveId: 'way2sona_20160428_1532',
    directStreams: [
      {
        source: 'Internet Archive (أرشيف الإنترنت)',
        quality: 'MP4',
        url: 'https://archive.org/download/way2sona_20160428_1532/%D9%83%D8%B1%D8%AA%D9%88%D9%86%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%20%D9%83%D8%A7%D9%85%D9%84%20%D9%85%D9%86%20%D8%A3%D8%AC%D9%85%D9%84%20%D8%A7%D9%81%D9%84%D8%A7%D9%85%20%D8%A7%D9%84%D9%83%D8%B1%D8%AA%D9%88%D9%86%20%D8%A7%D9%84%D8%A7%D8%B3%D9%84%D8%A7%D9%85%D9%8A%20%D8%AC%D9%85%D9%8A%D9%84%20%D8%AC%D8%AF%D8%A7.ogv',
        note: 'بث مباشر من أرشيف الإنترنت'
      }
    ]
  },

  // ===================== مسلسلات عربية =====================
  {
    id: 'ar_ser_tatar',
    catalogId: 'arabic_series',
    type: 'series',
    name: 'سلسلة التتار من البداية إلى عين جالوت',
    poster: 'https://archive.org/services/img/Tatar-series-from-start-to-eye-Goliath_uP_bY_mUSLEm',
    background: 'https://archive.org/services/img/Tatar-series-from-start-to-eye-Goliath_uP_bY_mUSLEm',
    releaseInfo: '2011',
    genres: ['تاريخي', 'وثائقي'],
    description:
      'سلسلة وثائقية وتاريخية عربية تستعرض تاريخ التتار منذ نشأتهم وحتى معركة عين جالوت.',
    archiveId: 'Tatar-series-from-start-to-eye-Goliath_uP_bY_mUSLEm',
    videos: []
  },

  // ===================== أعمال مدبلجة عربية =====================
  {
    id: 'ar_dub_voltron',
    catalogId: 'arabic_dubbed',
    type: 'series',
    name: 'فولترون (مدبلج عربي - النسخة الأصلية 1993)',
    poster:
      'https://archive.org/download/v0ltr0n-arabic-dub-jordan-1993_202105/v0ltr0n-arabic-dub-jordan-1993_202105.thumbs/%D9%81%D9%88%D9%84%D8%AA%D8%B1%D9%88%D9%86%20_%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%2001%20[%D8%A7%D9%84%D9%86%D8%B3%D8%AE%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A%D8%A9]_000056.jpg',
    background:
      'https://archive.org/download/v0ltr0n-arabic-dub-jordan-1993_202105/v0ltr0n-arabic-dub-jordan-1993_202105.thumbs/%D9%81%D9%88%D9%84%D8%AA%D8%B1%D9%88%D9%86%20_%20%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%2001%20[%D8%A7%D9%84%D9%86%D8%B3%D8%AE%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A%D8%A9]_000056.jpg',
    releaseInfo: '1984 - دبلجة 1993',
    genres: ['أنمي', 'مغامرات', 'خيال علمي'],
    description:
      'الأنمي الكلاسيكي الشهير فولترون (Voltron) بالدبلجة العربية الأردنية الكلاسيكية - 52 حلقة كاملة.',
    archiveId: 'v0ltr0n-arabic-dub-jordan-1993_202105',
    videos: Array.from({ length: 52 }, (_, i) => {
      const ep = i + 1;
      const epStr = String(ep).padStart(2, '0');
      const suffix = ep === 52 ? ' والأخيرة' : '';
      const filename = `فولترون _ الحلقة ${epStr}${suffix} [النسخة الأصلية].mp4`;
      return {
        id: `ar_dub_voltron:1:${ep}`,
        title: `الحلقة ${ep}${suffix}`,
        season: 1,
        episode: ep,
        released: '1993-08-10T00:00:00.000Z',
        directStreams: [
          {
            source: 'Internet Archive (أرشيف الإنترنت)',
            quality: 'MP4',
            url: `https://archive.org/download/v0ltr0n-arabic-dub-jordan-1993_202105/${encodeURIComponent(filename)}`,
            note: `الدبلجة العربية الكلاسيكية - الحلقة ${epStr}`
          }
        ]
      };
    })
  },
  {
    id: 'ar_dub_islamic_cartoons',
    catalogId: 'arabic_dubbed',
    type: 'series',
    name: 'مجموعة أفلام وحكايات الكرتون العربية',
    poster: 'https://archive.org/services/img/way2sona_20160428_1532',
    background: 'https://archive.org/services/img/way2sona_20160428_1532',
    releaseInfo: '2016',
    genres: ['كرتون', 'عائلي', 'مغامرات'],
    description:
      'مجموعة مختارة من أفلام وحكايات الكرتون العربية والمدبلجة مثل الفتى الأندلسي، الفرسان الثلاثة، وعلي بابا والأربعين حرامي.',
    archiveId: 'way2sona_20160428_1532',
    videos: [
      {
        id: 'ar_dub_islamic_cartoons:1:1',
        title: 'الفتى الأندلسي',
        season: 1,
        episode: 1,
        released: '2016-04-28T00:00:00.000Z',
        directStreams: [
          {
            source: 'Internet Archive (أرشيف الإنترنت)',
            quality: 'MP4',
            url: `https://archive.org/download/way2sona_20160428_1532/${encodeURIComponent('الفتى الأندلسي أجمل واروع كارتون اسلامي.mp4')}`,
            note: 'الفتى الأندلسي - بث مباشر MP4'
          }
        ]
      },
      {
        id: 'ar_dub_islamic_cartoons:1:2',
        title: 'الفرسان الثلاثة',
        season: 1,
        episode: 2,
        released: '2016-04-28T00:00:00.000Z',
        directStreams: [
          {
            source: 'Internet Archive (أرشيف الإنترنت)',
            quality: 'MP4',
            url: `https://archive.org/download/way2sona_20160428_1532/${encodeURIComponent('الفرسان الثلاثة اجمل كارتون اسلامي.mp4')}`,
            note: 'الفرسان الثلاثة - بث مباشر MP4'
          }
        ]
      },
      {
        id: 'ar_dub_islamic_cartoons:1:3',
        title: 'علي بابا والأربعين حرامي - الجزء الأول',
        season: 1,
        episode: 3,
        released: '2016-04-28T00:00:00.000Z',
        directStreams: [
          {
            source: 'Internet Archive (أرشيف الإنترنت)',
            quality: 'MP4',
            url: `https://archive.org/download/way2sona_20160428_1532/${encodeURIComponent('على بابا والاربعين حرامي الجزء الاول 1.mp4')}`,
            note: 'الجزء الأول - بث مباشر MP4'
          }
        ]
      },
      {
        id: 'ar_dub_islamic_cartoons:1:4',
        title: 'علي بابا والأربعين حرامي - الجزء الثاني',
        season: 1,
        episode: 4,
        released: '2016-04-28T00:00:00.000Z',
        directStreams: [
          {
            source: 'Internet Archive (أرشيف الإنترنت)',
            quality: 'MP4',
            url: `https://archive.org/download/way2sona_20160428_1532/${encodeURIComponent('على بابا و الاربعين حرامى الجزء الثاني 2.mp4')}`,
            note: 'الجزء الثاني - بث مباشر MP4'
          }
        ]
      },
      {
        id: 'ar_dub_islamic_cartoons:1:5',
        title: 'حكايات جدي',
        season: 1,
        episode: 5,
        released: '2016-04-28T00:00:00.000Z',
        directStreams: [
          {
            source: 'Internet Archive (أرشيف الإنترنت)',
            quality: 'MP4',
            url: `https://archive.org/download/way2sona_20160428_1532/${encodeURIComponent('حكايات جدي كرتون جميل جدا.mp4')}`,
            note: 'حكايات جدي - بث مباشر MP4'
          }
        ]
      }
    ]
  }
];

module.exports = CURATED_ITEMS;
