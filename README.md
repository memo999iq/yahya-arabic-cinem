# إضافة Stremio للمحتوى العربي (Arabic Stremio Addon)

إضافة مبنية باستخدام **Node.js** وحزمة **`stremio-addon-sdk`** الرسمية، مخصصة لتصفح وتشغيل:
- **أفلام عربية** (`arabic_movies`)
- **مسلسلات عربية** (`arabic_series`)
- **أعمال مدبلجة عربية** (`arabic_dubbed` — أنمي، كرتون، ومسلسلات مدبلجة)

تدعم الإضافة البحث (`search`) والفلترة حسب التصنيف (`genre`)، وتعرض اسم المصدر بوضوح بجانب كل رابط بث، مع مهلة زمنية (`timeout`) وعزل للأخطاء (`try/catch` + `Promise.allSettled`) لضمان عدم توقف الإضافة عند تعطل أي مصدر.

---

## 1. المتطلبات والتشغيل محلياً

تأكد من تثبيت **Node.js (الإصدار 18 أو أحدث)**، ثم نفّذ الأوامر التالية داخل مجلد المشروع:

```bash
npm install
npm start
```

سيعمل الخادم افتراضياً على المنفذ `7000` (يمكنك تغييره عبر متغير البيئة `PORT`)، وسيظهر لك رابط الـ Manifest في الطرفية:

```text
http://127.0.0.1:7000/manifest.json
```

---

## 2. إضافة الإضافة إلى تطبيق Stremio

1. افتح تطبيق **Stremio** (على الكمبيوتر أو الويب أو الهاتف).
2. انتقل إلى قائمة **الإضافات (Addons)** من الشريط الجانبي.
3. اضغط على زر **إضافة عبر الرابط (+ Add Addon / Install via URL)** في الأعلى.
4. الصق الرابط التالي ثم اضغط **Install**:
   ```text
   http://127.0.0.1:7000/manifest.json
   ```
   *(ملاحظة: إذا كنت تشغّل Stremio من جهاز آخر على نفس الشبكة المحلية، استبدل `127.0.0.1` بعنوان IP الخاص بجهازك مثل `http://192.168.1.10:7000/manifest.json`).*

---

## 3. إضافة مصادر مشاهدة جديدة أو تحديثها

تم فصل طبقة جلب المصادر داخل المجلد `src/providers/`:

- **`src/data/curatedCatalog.js`**: يحتوي على الكتالوج المنسّق والروابط المباشرة للأفلام والمسلسلات والحلقات. يمكنك إضافة أعمال جديدة أو تحديث روابط `url` واسم المصدر `source` مباشرة هنا.
- **`src/providers/archiveOrgProvider.js`**: يتصل بواجهة أرشيف الإنترنت (`archive.org`) ديناميكياً للبحث وجلب الحلقات وروابط MP4 المباشرة.
- **`src/providers/index.js`**: يجمع كل المزوّدات في مصفوفة `STREAM_PROVIDERS`.

### خطوات إضافة مزوّد (Provider) جديد:
1. أنشئ ملفاً جديداً داخل `src/providers/` (مثلاً `customProvider.js`) يصدّر:
   ```js
   const { fetchJsonWithTimeout } = require('../utils/http');

   module.exports = {
     name: 'اسم المصدر الجديد',
     async getStreams(type, id) {
       // جلب الروابط مع مهلة زمنية
       // const data = await fetchJsonWithTimeout('https://api.example.com/...', {}, 8000);
       return [
         {
           name: 'اسم المصدر الجديد\n1080p',
           title: 'المصدر: اسم المصدر الجديد | الجودة: 1080p',
           url: 'https://example.com/video.mp4',
           behaviorHints: { notWebReady: false }
         }
       ];
     }
   };
   ```
2. استورد الملف الجديد وأضفه إلى مصفوفة `STREAM_PROVIDERS` في `src/providers/index.js`:
   ```js
   const customProvider = require('./customProvider');
   const STREAM_PROVIDERS = [curatedProvider, archiveOrgProvider, customProvider];
   ```
3. أعد تشغيل الخادم (`npm start`) وستظهر نتائج المصدر الجديد تلقائياً بجانب بقية المصادر.
