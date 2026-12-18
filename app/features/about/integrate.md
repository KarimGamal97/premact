# About Feature — API Integration Contract

Feature module: `app/features/about/`
Mock flag: `USE_ABOUT_MOCK` in `app/features/about/constants.ts`

---

## Fetch About Page Data

- **Endpoint:** `GET /api/about`
- **Service:** `fetchAboutPayload()` in `app/features/about/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "process_nodes": [
    {
      "id": "listen",
      "arm_index": 0,
      "position": "spine",
      "i18n_key": "listen"
    },
    {
      "id": "insight",
      "arm_index": 0,
      "position": "tip",
      "i18n_key": "insight"
    }
  ]
}
```

### Enums

- `arm_index`: `0 | 1 | 2` (top, middle, bottom horizontal arm of the E diagram)
- `position`: `"spine" | "tip"`
- `i18n_key`: `"listen" | "insight" | "define" | "bringToLife" | "launch" | "learn"`
