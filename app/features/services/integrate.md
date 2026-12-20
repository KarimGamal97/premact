# Services Feature — API Integration Contract

Feature module: `app/features/services/`
Mock flag: `USE_SERVICES_MOCK` in `app/features/services/constants.ts`

---

## Fetch Services Landing Data

- **Endpoint:** `GET /api/services`
- **Service:** `fetchServicesPayload()` in `app/features/services/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "items": [
    {
      "id": "brand-strategy",
      "number": "01",
      "i18n_key": "brandStrategy",
      "projects": [
        {
          "id": "brand-strategy-bala-strategy",
          "work_slug": "bala-strategy",
          "project_key": "balaStrategy",
          "category_key": "coffee",
          "image_src": "/images/work/bala-strategy/cover.webp"
        }
      ]
    }
  ]
}
```

### Enums

- `id`: `"brand-strategy" | "brand-identity" | "production" | "studio" | "social" | "performance" | "digital-solutions"`
- `i18n_key`: `"brandStrategy" | "brandIdentity" | "production" | "studio" | "social" | "performance" | "digitalSolutions"`

---

## Fetch Service Detail Data

- **Endpoint:** `GET /api/services/:slug`
- **Service:** `fetchServiceDetailPayload(slug)` in `app/features/services/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "id": "brand-strategy",
  "i18n_key": "brandStrategy",
  "hero_image_src": "/images/services/brand-strategy-banner.png",
  "deliverables": [
    {
      "id": "bs-del-01",
      "number": "01",
      "key": "01",
      "image_src": "/images/services/deliverable-positioning.png"
    }
  ],
  "steps": [{ "number": "1" }],
  "projects": [
    {
      "id": "brand-strategy-bala-strategy",
      "work_slug": "bala-strategy",
      "project_key": "balaStrategy",
      "category_key": "coffee",
      "image_src": "/images/work/bala-strategy/cover.webp"
    }
  ],
  "next_service": {
    "id": "brand-identity",
    "i18n_key": "brandIdentity",
    "image_src": "/images/services/brand-identity-banner.png"
  }
}
```
