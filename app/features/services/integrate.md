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
      "id": "consumer-insights",
      "number": "01",
      "i18n_key": "consumerInsights",
      "projects": [
        {
          "id": "ci-grand-sky",
          "project_key": "grandSky",
          "tag_key": "researchTravel",
          "image_src": "/images/home/grand-sky.png"
        }
      ]
    }
  ]
}
```

### Enums

- `id`: `"consumer-insights" | "brand-strategy" | "brand-identity" | "production" | "studio" | "social" | "performance" | "digital-solutions"`
- `i18n_key`: `"consumerInsights" | "brandStrategy" | "brandIdentity" | "production" | "studio" | "social" | "performance" | "digitalSolutions"`

---

## Fetch Service Detail Data

- **Endpoint:** `GET /api/services/:slug`
- **Service:** `fetchServiceDetailPayload(slug)` in `app/features/services/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "id": "consumer-insights",
  "i18n_key": "consumerInsights",
  "hero_image_src": "/images/services/consumer-insights-hero.png",
  "deliverables": [
    {
      "id": "ci-del-01",
      "number": "01",
      "key": "01",
      "image_src": "/images/services/deliverable-audience-research.png"
    }
  ],
  "steps": [
    {
      "number": "1"
    }
  ],
  "projects": [
    {
      "id": "ci-proj-grand-sky",
      "project_key": "grandSky",
      "tag_key": "brandIdentityStudio",
      "image_src": "/images/home/grand-sky.png"
    }
  ],
  "next_service": {
    "id": "brand-strategy",
    "i18n_key": "brandStrategy",
    "image_src": "/images/services/brand-strategy-banner.png"
  }
}
```

### Detail Enums

- `deliverables[].number` / `key`: `"01" | "02" | "03"`
- `steps[].number`: `"1" | "2" | "3"`
- `projects[].tag_key`: `"brandIdentityStudio" | "socialPerformance" | "digitalSolutions" | "consumerInsights" | "brandStrategy" | "productionStudio" | "brandStrategyIdentity" | "socialDigital" | "brandIdentity"`
