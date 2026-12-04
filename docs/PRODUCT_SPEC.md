# RapiPajak
Source: CASC master prompt v1.2 §5.5 and §3–6. Original PDF not attached. Engine uses synthetic fixture, inspect `src/config.mjs` and `src/engine.mjs`.

Fixture:
```json
{
  "period": "2026-11",
  "recap": [
    {
      "transaction_id": "T01",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 100000,
      "document_ref": "DOC-01"
    },
    {
      "transaction_id": "T02",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 500000,
      "document_ref": "DOC-02"
    },
    {
      "transaction_id": "T03",
      "date": "2026-11-15",
      "period": "2026-10",
      "amount_idr": 300000,
      "document_ref": "DOC-03"
    },
    {
      "transaction_id": "T04",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 400000,
      "document_ref": ""
    },
    {
      "transaction_id": "T05",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 500000,
      "document_ref": "DOC-05"
    }
  ],
  "source": [
    {
      "transaction_id": "T01",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 100000,
      "document_ref": "DOC-01"
    },
    {
      "transaction_id": "T02",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 450000,
      "document_ref": "DOC-02"
    },
    {
      "transaction_id": "T03",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 300000,
      "document_ref": "DOC-03"
    },
    {
      "transaction_id": "T04",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 400000,
      "document_ref": "DOC-04"
    },
    {
      "transaction_id": "T05",
      "date": "2026-11-15",
      "period": "2026-11",
      "amount_idr": 500000,
      "document_ref": "DOC-05"
    }
  ]
}
```
Output: Pre-Filing Validation Report. No real decisions/actions.
