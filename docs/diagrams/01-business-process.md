# 01 — Business process (As-Is / To-Be)

Time tracker คือนาฬิกาจับเวลาพร้อมป้ายชื่อและประวัติ session ที่ทำงานในเบราว์เซอร์ (Next.js) เริ่ม หยุด แก้ ลบ ดูรายการตามช่วง (All, Today, This week) และส่งออก CSV โดยเก็บใน localStorage `/api/mcp` ไม่มีเครื่องมือเพราะข้อมูลไม่ออกจากเบราว์เซอร์

Last reviewed: 2026-11-28 · commit `27273af`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart TD
  V["Visitor opens page"] --> LOAD["local store reads localStorage time-tracker-v2 (+ time-tracker-seq counter)"]
  LOAD --> OK{"saved sessions valid?"}
  OK -->|"wrong shape"| IGN["ignored, start empty"]
  OK -->|"yes (bad entries or end before start dropped)"| SES["saved sessions, a running one keeps running across reloads"]
  IGN --> PAGE["timer card + ledger + total"]
  SES --> PAGE
  PAGE --> START["Start with label (only one session runs)"]
  START --> WRITE["write to localStorage"]
  PAGE --> STOP["Stop: end time set"]
  STOP --> WRITE
  PAGE --> EDIT["Edit name, start, end (no future time, end after start)"]
  EDIT --> WRITE
  PAGE --> RM["Remove one or Clear list (running session kept)"]
  RM --> UNDO["Undo toast 6 s"]
  UNDO --> WRITE
  PAGE --> RANGE["filter All / Today (local midnight) / This week (Monday)"]
  PAGE --> CSV["Export CSV of list on screen (browser Blob download)"]
  WRITE -->|"storage full or blocked"| MEM["in memory for this visit only"]
  AGENT["MCP client POST /api/mcp"] --> RPC["initialize, tools/list (empty); tools/call refused"]
  PAGE -.->|"runtime error"| SENTRY["Sentry: errors only, personal data stripped; off when DSN unset"]
```

Sources: `app/page.tsx`, `lib/time-tracker.ts`, `lib/local-store.ts`, `app/api/mcp/route.ts`, `lib/site.ts`, `app/robots.ts`, `app/sitemap.ts`, `next.config.ts`, `lib/sentry.ts`, `README.md`, `PRODUCT.md`

ข้อเท็จจริงสำคัญจากโค้ด:

- ไม่มีบัญชี sync แท็ก ราคา หรือรายงานรายเดือน
- ข้อจำกัดข้ามแท็บและ finding ที่ยอมรับแล้วอยู่ใน `PRODUCT.md` §Known limits
- การ deploy: Vercel ผูก repo นี้ push `main` = deploy ตาม `PRODUCT.md` (2026-11-18) [ต้องยืนยัน: สถานะวันนี้เช็กใน Vercel]
- `README.md` ยังเขียนว่าไม่มี export แต่โค้ดและ `PRODUCT.md` มี Export CSV: เอกสารไม่ตรงกัน

## To-Be (ไม่มีแหล่งที่เขียนไว้)

ไม่มี To-Be ที่เขียนไว้

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | `README.md` บอกว่า "No ... export" แต่โค้ดมี Export CSV → README ตรงกับโค้ด | todo | claude | `README.md` §What it does not do; `app/page.tsx` (`sessionsCsv`) |
| G2 | ไม่มี To-Be ของกระบวนการเขียนไว้ → owner กำหนดเป้าหมาย (ฟีเจอร์/ขอบเขตถัดไป) หรือยืนยันว่า As-Is คือเป้าหมายสุดท้าย | decide | owner | ไม่มีใน `PRODUCT.md` / `README.md` / `specs/` |
