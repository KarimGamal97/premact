# Work Feature — API Integration Contract

Feature module: `app/features/work/`
Mock flag: `USE_WORK_MOCK` in `app/features/work/constants.ts`

---

## 1. Fetch Work Portfolio Data

- **Endpoint:** `GET /api/work`
- **Service:** `fetchWorkPayload()` in `app/features/work/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "projects": [
    {
      "id": "arabiano",
      "i18n_key": "arabiano",
      "image_src": "/images/work/arabiano/cover.png",
      "category_key": "food",
      "location": "egypt",
      "service_tags": ["brand-identity", "brand-strategy"]
    }
  ]
}
```

### Enums

- `category_key`: `"food" | "hr" | "petCare" | "sustainability" | "coffee" | "healthcare" | "buildingMaterials" | "legal" | "dentalTech" | "travel" | "fashion" | "beauty" | "logistics" | "retail"`
- `location`: `"egypt" | "gulf" | "regional"`
- `service_tags[]`: `"brand-strategy" | "brand-identity" | "production" | "studio" | "social" | "performance" | "digital-solutions"`

---

## 2. Fetch Work Case Study Detail

- **Endpoint:** `GET /api/work/:slug`
- **Service:** `fetchWorkCaseStudy(slug)` in `app/features/work/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "id": "wee-cheese-performance",
  "i18n_key": "weeCheesePerformance",
  "hero_image_src": "/images/work/wee-cheese-performance/cover.webp",
  "category_key": "food",
  "location": "egypt",
  "service_tags": ["performance"],
  "gallery_images": [
    "/images/work/wee-cheese-performance/01.webp",
    "/images/work/wee-cheese-performance/02.webp"
  ],
  "youtube_videos": [
    "https://www.youtube.com/watch?v=VIDEO_ID"
  ],
  "results": [
    { "key": "m1", "value": "24×" },
    { "key": "m2", "value": "40M+" },
    { "key": "m3", "value": "2" }
  ],
  "next_project_ids": ["wee-cheese-social", "grand-sky-performance"]
}
```

### Notes

- When `gallery_images.length <= 2`, the UI renders a static grid with no slider controls.
- When `gallery_images.length > 2`, the UI renders an interactive horizontal snap slider with prev/next controls and pagination dots.
- When `results` is empty, `WorkCaseResultsSection` renders only the top rule and CTA button.
