# Home Feature — API Integration Contract

Feature module: `app/features/home/`
Mock flag: `USE_HOME_MOCK` in `app/features/home/constants.ts`

---

## 1. Fetch Home Landing Data

- **Endpoint:** `GET /api/home`
- **Service:** `fetchHomePayload()` in `app/features/home/services/index.ts`

### Response Payload (`200 OK`, snake_case)

```json
{
  "showreel_poster_src": "/images/home/showreel-poster.png",
  "projects": [
    {
      "id": "grand-sky",
      "i18n_key": "grandSky",
      "image_src": "/images/home/grand-sky.png",
      "href": "#work"
    }
  ],
  "featured_cases": [
    {
      "id": "fc-grand-sky",
      "i18n_key": "grandSky",
      "image_src": "/images/home/grand-sky.png",
      "service_chips": ["brandIdentity", "studio"],
      "href": "/work"
    }
  ],
  "services": [
    {
      "id": "consumer-insights",
      "number": "01",
      "i18n_key": "consumerInsights",
      "icon": "users",
      "preview_image_src": "/images/home/grand-sky.png",
      "href": "#contact"
    }
  ],
  "process_steps": [
    {
      "id": "listen",
      "number": "01",
      "i18n_key": "listen"
    }
  ],
  "client_rows": [
    [
      {
        "id": "r1-hexa",
        "mark": "hexa-labs",
        "name": "Hexa Labs"
      }
    ]
  ]
}
```

---

## 2. Submit Contact Enquiry

- **Endpoint:** `POST /api/contact/enquiries`
- **Service:** `postContactEnquiry(payload)` in `app/features/home/services/index.ts`

### Request Payload (snake_case)

```json
{
  "channel": "whatsapp",
  "enquiry_type": "new_business",
  "full_name": "Karim Sayed",
  "email": "name@company.com",
  "company": "Acme Co.",
  "phone": "+20 100 000 0000",
  "markets": ["egypt", "saudi_arabia"],
  "message": "We want to launch a new brand identity across Egypt and KSA."
}
```

### Enums

- `channel`: `"whatsapp" | "call" | "message"`
- `enquiry_type`: `"new_business" | "partnership" | "other"`
- `markets[]`: `"egypt" | "saudi_arabia" | "uae" | "qatar" | "kuwait" | "oman" | "bahrain" | "cross_regional"`

### Response Payload (`201 Created`, snake_case)

```json
{
  "reference_id": "PM-482910",
  "received_at": "2026-12-14T20:00:00.000Z"
}
```
