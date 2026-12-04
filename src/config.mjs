export default {
  "name": "RapiPajak",
  "industry": "PRE-FILING VALIDATION / MITRA 23",
  "headline": "Rapikan data sebelum proses pelaporan.",
  "desc": "Temukan ketidaksesuaian nominal, periode dan referensi dokumen sebelum review konsultan.",
  "accent": "#1b6652",
  "paper": "#faf8f4",
  "ink": "#25322d",
  "result": "Pre-Filing Validation Report",
  "problem": "Perbedaan antara rekap dan dokumen sumber dapat memperlambat review konsultan.",
  "steps": [
    "Import rekap dan dokumen sumber",
    "Bandingkan nominal, periode dan bukti",
    "Koreksi rekap lalu ekspor laporan"
  ],
  "seed": {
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
};
