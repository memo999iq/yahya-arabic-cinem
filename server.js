const { addonBuilder, serveHTTP } = require('stremio-addon-sdk');
const manifest = require('./manifest');
const catalogHandler = require('./catalogHandler');
const metaHandler = require('./metaHandler');
const streamHandler = require('./streamHandler');

const PORT = process.env.PORT || 7000;

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(catalogHandler);
builder.defineMetaHandler(metaHandler);
builder.defineStreamHandler(streamHandler);

serveHTTP(builder.getInterface(), { port: PORT })
  .then(({ url }) => {
    console.log('====================================================');
    console.log('تم تشغيل إضافة Stremio العربية بنجاح!');
    console.log(`رابط الإضافة (Manifest URL): ${url}`);
    console.log('أضف هذا الرابط داخل تطبيق Stremio للتثبيت المباشر.');
    console.log('====================================================');
  })
  .catch((err) => {
    console.error('فشل تشغيل خادم الإضافة:', err);
    process.exit(1);
  });
