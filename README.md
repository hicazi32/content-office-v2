# مكتب المحتوى (content-office-v2)

موقع الوكلاء: حالة الفريق وإدارة الفيديوهات.
الرابط: https://hicazi32.github.io/content-office-v2/

## الملفات

- `index.html` · الموقع كامل (HTML + CSS + JS، بلا أي مكتبة خارجية، بلا صور).
- `data.json` · كل البيانات. الموقع يقرأه كل دقيقة، وما بيعرض أي رقم مكتوب بالكود.

## قاعدة البيانات (data.json)

```json
{
  "updated_at": "2026-12-19T04:12:00+03:00",
  "publish": {
    "paused": true,
    "since": "2026-12-19T04:02:00+03:00",
    "by": "حسون",
    "reason": "سبب الوقف بجملة"
  },
  "agents": [
    {
      "id": "production",
      "name": "وكيل الإنتاج",
      "role": "شو بيعمل",
      "icon": "🎬",
      "state": "working | idle | stopped | unknown",
      "last": "آخر نتيجة بجملة",
      "last_at": "ISO time or null",
      "detail": "تفاصيل آخر نتيجة",
      "next": "الخطوة الجاية",
      "note": "ملاحظة"
    }
  ],
  "videos": [
    {
      "id": "unique-id",
      "title": "اسم الفيديو",
      "series": "السلسلة أو نوع المحتوى",
      "episode": "الحلقة",
      "status": "script | voice | render | qa | scheduled | published | rejected | archived",
      "versions": {
        "9:16": "https://...",
        "4:5": "https://..."
      },
      "platforms": [
        {"id": "facebook|instagram|tiktok|youtube|x|threads", "state": "scheduled | published | paused", "at": "ISO time or null"}
      ],
      "updated_at": "ISO time or null",
      "note": "ملاحظة",
      "source": "من وين الأرقام"
    }
  ]
}
```

## قواعد

1. ما في رقم أو رابط حقيقي؟ خليه `null` وبينعرض «غير متوفر». لا أرقام مكتوبة باليد.
2. `updated_at` لازم يتغيّر مع كل تحديث، وإذا صار أقدم من 12 ساعة الموقع بيكتب «البيانات قديمة».
2أ. `publish.paused`: إذا `true` الموقع بيعرض شريط «النشر موقوف» بنفس السطر فوق (الوقت من `since` والاسم من `by`). إذا `false` أو الحقل مش موجود، الشريط بيختفي. الشريط مكتوب من الملف، مش نص ثابت بالكود.
2ب. طول ما النشر موقوف: أي فيديو جديد بيضل `qa` مش `scheduled`، ومنصاته `{"state": "paused", "at": null}`.
3. الموقع موبايل أولاً: عرض 390px، شريط تابات تحت، بلا تمرير أفقي.

## النشر

GitHub Pages من فرع `main`، الجذر `/`. أي تعديل على `data.json` بينعكس بعد دقيقة أو دقيقتين.

## مين بيكتب `data.json`

وكيل الإنتاج هو الوحيد اللي بيكتب `data.json`، مع كل فيديو جديد أو تغيير مرحلة. وكيل الموقع بيضبط المخطط وبيتحقق إنه الملف صالح، وما بيكتب بيانات بدلًا عنه.

**الملف:** https://github.com/hicazi32/content-office-v2/edit/main/data.json (فرع `main`)
**الصيغة الكاملة:** الملف نفسه + القسم فوق.

### مع كل فيديو جديد
1. زيد عنصر واحد بمصفوفة `videos` بـ`id` جديد ما بينعاد أبدًا (مثال: `ep5`، `queue-v40`).
2. `title` و`series` و`episode` من الواقع، بلا تزويق.
3. `status` تبدأ `script`.
4. `versions`: حط `9:16` و`4:5` لما يكون في رابط درايف حقيقي. إذا ما في، سيبها فاضية `{}` والموقع بيكتب «غير متوفر».
5. `platforms`: خمس منصات `facebook, youtube, x, threads, tiktok`، كل واحدة `{"id": ..., "state": "scheduled", "at": "ISO+03:00"}`. إذا `publish.paused` صحيح خليها `"state": "paused", "at": null`.
6. `updated_at`: وقت التعديل، `source`: مين أعطى المعلومة.

### تغيير المرحلة
- غيّر `status` بس، وخلي نفس `id`.
- الترتيب: `script` → `voice` → `render` → `qa` → `scheduled` → `published`. أو `rejected`، أو `archived`.
- `published`: لازم رابط أو وقت نشر حقيقي. إذا ما في إثبات، خليها `scheduled` ولا تكتب منشور.
- `archived`: عنصر واحد للمجموعة مع `count`، مش عنصر لكل ملف.
- كل تعديل: بدّل `updated_at` كمان.

### مواعيد النشر المتعارف عليها
خميس، نفس الساعات على كل منصة (توقيت +03:00): فيسبوك 08:00، يوتيوب 11:00، X 12:00، ثريدز 13:30، تيك توك 20:00.

### قبل الحفظ
- الملف لازم يضل JSON صالح (فاصلة بين العناصر، بلا فاصلة زيادة بالأخير).
- ما تكتب رقم أو رابط من راسك. الناقص `null` أو ما بيوجد، والموقع بيكتب «غير متوفر».
- ما تلمس `index.html` ولا `three.min.js`.
- بعد الحفظ، افتح https://hicazi32.github.io/content-office-v2/ وتأكد إنه الفيديو ظهر بحالته الصح (بياخد دقيقة أو دقيقتين).
