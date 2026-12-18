# Work Feature — API Integration Contract

Feature module: `app/features/work/`
Mock flag: `USE_WORK_MOCK` in `app/features/work/constants.ts`

---

## Fetch Work Portfolio Data

- **Endpoint:** `GET /api/work`
- **Service:** `fetchWorkPayload()` in `app/features/work/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "projects": [
    {
      "id": "grand-sky",
      "i18n_key": "grandSky",
      "image_src": "/images/home/grand-sky.png",
      "service_tags": ["brand-identity", "studio"]
    }
  ]
}
```

### Enums

- `i18n_key`: `"grandSky" | "weeCheese" | "alYoumTak" | "nileCoast" | "qasrFoods" | "deltaMotors"`
- `service_tags[]`: `"consumer-insights" | "brand-strategy" | "brand-identity" | "production" | "studio" | "social" | "performance" | "digital-solutions"`
