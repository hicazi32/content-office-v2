# مكتب المحتوى (content-office-v2)

موقع الوكلاء: حالة الفريق وإدارة الفيديوهات.
الرابط: https://hicazi32.github.io/content-office-v2/

## الملفات

- `index.html` — الموقع كامل (HTML + CSS + JS، بلا أي مكتبة خارجية، بلا صور).
- `data.json` — كل البيانات. الموقع يقرأه كل دقيقة، وما بيعرض أي رقم مكتوب بالكود.

## قاعدة البيانات (data.json)

```json
{
  "updated_at": "2026-12-19T04:12:00+03:00",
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
        {"id": "facebook|instagram|tiktok|youtube|x|threads", "state": "published", "at": "ISO time or null"}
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
3. الموقع موبايل أولاً: عرض 390px، شريط تابات تحت، بلا تمرير أفقي.

## النشر

GitHub Pages من فرع `main`، الجذر `/`. أي تعديل على `data.json` بينعكس بعد دقيقة أو دقيقتين.
