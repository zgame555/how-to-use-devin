# ใช้ Devin ให้เต็มประสิทธิภาพ

> **หลักเดียวที่ต้องจำ:** มอบหมายงานให้ Devin เหมือนมอบให้วิศวกรคนหนึ่ง — ให้บริบท สิทธิ์ และเกณฑ์เสร็จที่ตรวจได้
>
> **งานยังไม่ชัด:** เริ่มใน Ask Devin เพื่อสำรวจและวางแผนก่อนเขียนโค้ด
>
> **งานชัดและรันจากเครื่องเราได้:** ใช้ Devin CLI หรือ Devin Desktop
>
> **งานต้องทำต่อเอง ใช้ browser/VM หรือทำหลายชิ้นขนานกัน:** ใช้ Cloud Devin แล้วปิดวงจรด้วย test, CI, PR review และหลักฐานการทำงานจริง

คู่มือนี้อธิบายวิธีใช้ **Cloud Devin, Ask Devin, Devin CLI, Devin Desktop, Devin Review และ Devin API** สำหรับงาน software engineering ตั้งแต่การเตรียม repo ไปจนถึงการขยายใช้งานในทีม โดยเน้นความน่าเชื่อถือ ความปลอดภัย เวลา review และต้นทุนต่อผลงานที่ merge ได้จริง

ข้อมูลผลิตภัณฑ์และราคาอัปเดตล่าสุด: **2 สิงหาคม 2026** — UI, แผนราคา, model aliases และความสามารถเปลี่ยนได้เสมอ โปรดตรวจ [Devin Docs](https://docs.devin.ai/), [release notes](https://docs.devin.ai/release-notes/overview) และ [pricing](https://devin.ai/pricing) ก่อนใช้ตัวเลขตัดสินใจทางธุรกิจ

### ทางลัดสำหรับผู้อ่าน

| ถ้าต้องการ | เริ่มอ่านที่ |
|---|---|
| เลือกว่าจะใช้ Ask, Cloud, CLI หรือ Desktop | [เลือกพื้นผิวภายใน 30 วินาที](#3-เลือกพื้นผิวภายใน-30-วินาที) |
| เริ่มใช้กับ repo ใหม่ | [Onboard repo ให้พร้อม](#4-onboard-repo-ให้พร้อมก่อนสั่งงานจริง) |
| เขียน prompt ที่ทำงานได้จริง | [เขียน task contract](#5-เขียน-task-contract-แทน-prompt-กว้างๆ) |
| สอนกติกาและขั้นตอนให้ Devin จำ | [เลือก AGENTS.md, Knowledge, Skills และ Playbooks](#6-เลือก-agentsmd-knowledge-skills-และ-playbooks-ให้ถูกชั้น) |
| ใช้จาก terminal | [Devin CLI](#8-ใช้-devin-cli-และ-handoff-อย่างปลอดภัย) |
| ทำงาน Git/branch/PR ให้ปลอดภัย | [Git contract สำหรับ Devin](#git-contract-สำหรับ-devin) |
| แบ่ง migration หรือ backlog หลายงาน | [ขนานงานอย่างมีโครงสร้าง](#9-ขนานงานอย่างมีโครงสร้าง) |
| ตั้ง automation หรือเรียก API | [เชื่อมเข้ากับ SDLC](#11-เชื่อม-devin-เข้ากับ-sdlc-automation-และ-api) |
| คุม secrets, สิทธิ์ และ production | [Security และ approval boundaries](#12-security-secrets-และ-approval-boundaries) |
| ลด usage และค่าใช้จ่าย | [วัดต้นทุนจากงานที่สำเร็จ](#13-วัด-usage-และต้นทุนจากงานที่สำเร็จ) |

---

## สารบัญ

1. [แยกผลิตภัณฑ์ของ Devin ให้ออกก่อน](#1-แยกผลิตภัณฑ์ของ-devin-ให้ออกก่อน)
2. [งานแบบไหนเหมาะกับ Devin](#2-งานแบบไหนเหมาะกับ-devin)
3. [เลือกพื้นผิวภายใน 30 วินาที](#3-เลือกพื้นผิวภายใน-30-วินาที)
4. [Onboard repo ให้พร้อมก่อนสั่งงานจริง](#4-onboard-repo-ให้พร้อมก่อนสั่งงานจริง)
5. [เขียน task contract แทน prompt กว้างๆ](#5-เขียน-task-contract-แทน-prompt-กว้างๆ)
6. [เลือก AGENTS.md, Knowledge, Skills และ Playbooks ให้ถูกชั้น](#6-เลือก-agentsmd-knowledge-skills-และ-playbooks-ให้ถูกชั้น)
7. [Workflow มาตรฐานต่อหนึ่ง session](#7-workflow-มาตรฐานต่อหนึ่ง-session)
8. [ใช้ Devin CLI และ handoff อย่างปลอดภัย](#8-ใช้-devin-cli-และ-handoff-อย่างปลอดภัย)
9. [ขนานงานอย่างมีโครงสร้าง](#9-ขนานงานอย่างมีโครงสร้าง)
10. [พิสูจน์งานก่อน merge](#10-พิสูจน์งานก่อน-merge)
11. [เชื่อม Devin เข้ากับ SDLC, automation และ API](#11-เชื่อม-devin-เข้ากับ-sdlc-automation-และ-api)
12. [Security, secrets และ approval boundaries](#12-security-secrets-และ-approval-boundaries)
13. [วัด usage และต้นทุนจากงานที่สำเร็จ](#13-วัด-usage-และต้นทุนจากงานที่สำเร็จ)
14. [เคสใช้งานพร้อม prompt](#14-เคสใช้งานพร้อม-prompt)
15. [สัญญาณว่าระบบหรือวิธีมอบหมายงานผิด](#15-สัญญาณว่าระบบหรือวิธีมอบหมายงานผิด)
16. [Cheat sheet](#16-cheat-sheet)
17. [แหล่งอ้างอิงทางการ](#17-แหล่งอ้างอิงทางการ)

---

## 1. แยกผลิตภัณฑ์ของ Devin ให้ออกก่อน

คำว่า “ใช้ Devin” อาจหมายถึงพื้นผิวที่มีขอบเขตและสภาพแวดล้อมต่างกัน

| พื้นผิว | ทำงานที่ไหน | เหมาะกับ | ผลลัพธ์หลัก |
|---|---|---|---|
| **Ask Devin** | ดัชนี codebase บน cloud | ถามโครงสร้าง ค้น code วาง scope และสร้าง prompt ที่มีบริบท | คำตอบอ้างอิง code และแผน; ไม่แก้ไฟล์ |
| **Cloud Devin Agent** | VM ของ Devin ที่มี shell, IDE และ browser | งานที่ต้องทำเองต่อเนื่อง รัน service, ทดสอบ UI หรือเปิด PR | commits, PR, logs, screenshots/video |
| **Devin CLI** | เครื่องและ working tree ของเรา | สำรวจ แก้เร็ว ทำงานร่วมกันแบบ interactive และ script แบบ single-turn | local diff หรือ handoff ไป cloud |
| **Devin Desktop** | IDE บนเครื่องเรา | coding loop, preview, local agents และจัดการ local/cloud agents | local edits, previews, commits และ PRs |
| **Devin Review** | หน้า review ของ PR/MR | จัดกลุ่ม diff, หา bug/security risk และสนทนากับ codebase | review findings และ review actions |
| **Devin API / Automations** | service-to-service | สร้าง session จาก ticket, CI, schedule, webhook หรือระบบภายใน | sessions, messages, attachments และ metrics |

ข้อแตกต่างที่มักทำให้สับสน:

- **Ask** ใช้ทำความเข้าใจและวางแผน ส่วน **Agent** ลงมือแก้จริง
- **CLI** ใช้ไฟล์และเครื่องมือบนเครื่องเรา แต่ **Cloud Devin** เริ่มจาก snapshot ใน VM แยก
- **Knowledge, Playbooks และ cloud Secrets** เป็นความสามารถของ Cloud Devin; เอกสารปัจจุบันระบุว่า Devin CLI ยังไม่ดึงของเหล่านี้จากบัญชีโดยตรง
- **Devin Desktop** เป็น IDE และ command center ไม่ใช่ชื่อใหม่ของ Cloud Devin session
- **Devin Review** ช่วยลดภาระอ่าน diff แต่ไม่ใช่สิทธิ์อนุมัติแทน code owner หรือ security owner

เลือกจากตำแหน่งที่งานควรเกิดและหลักฐานที่ต้องได้ ไม่ใช่จากหน้าจอที่เปิดสะดวกที่สุด

---

## 2. งานแบบไหนเหมาะกับ Devin

Devin ทำได้ดีเมื่อ task มีองค์ประกอบต่อไปนี้:

1. มีจุดเริ่มและจุดจบชัด
2. มีตัวอย่างหรือ pattern ใน repo ให้ตาม
3. สภาพแวดล้อม build/test ได้จริง
4. มีวิธีตัดสิน pass/fail แบบ objective
5. เปลี่ยนแปลงแยกจากงานอื่นและ review ได้
6. สิทธิ์ที่ต้องใช้ถูกเตรียมไว้โดยไม่กว้างเกินจำเป็น

งานที่เหมาะมาก:

- reproduce และแก้ bug ที่มีขั้นตอนหรือ failing test
- เพิ่ม endpoint/component ตาม pattern เดิม
- เขียนหรือเพิ่ม coverage ของ test
- dependency/framework upgrade ที่แบ่งเป็นชิ้นได้
- refactor, modernization และ technical-debt backlog แบบ incremental
- codebase Q&A, PR review และ documentation maintenance
- integration กับ API ที่มีเอกสาร ตัวอย่าง และ test environment
- UI ที่มี Figma/reference และมีวิธีเปิดดูหลาย viewport

งานที่ควรออกแบบใหม่ก่อนมอบหมาย:

| อาการ | ปัญหา | ปรับก่อนเริ่ม |
|---|---|---|
| “ทำระบบนี้ให้เสร็จทั้งหมด” | ใหญ่และมี dependency หลายชั้น | ใช้ Ask Devin แตกเป็น slices และลำดับ dependency |
| “ทำให้โค้ดดีขึ้น” | ไม่มีนิยามว่าอะไรคือดี | ระบุ metric, ไฟล์, invariant และ non-goals |
| “ทำหน้าให้สวย” | ผลลัพธ์เป็นอัตวิสัย | ให้ design/reference, component rules และ viewport |
| “แก้ production ให้เลย” | side effect และ blast radius สูง | ใช้ read-only diagnosis, dry run, approval และ rollback |
| ไม่มีคำสั่ง build/test ที่รันได้ | agent พิสูจน์งานตัวเองไม่ได้ | แก้ environment และ CI ก่อน |
| ต้องตัดสิน product/architecture ที่ทีมยังไม่ตกลง | agent ต้องเดา policy | ให้เจ้าของงานตัดสินใจหรือทำ RFC ก่อน |

เอกสาร Devin ให้ rule of thumb ทั่วไปว่า **งานที่คนทำได้ภายในประมาณสามชั่วโมงมักเหมาะกับหนึ่ง session** ส่วนแนวทางสำหรับการขยายงานระดับ enterprise แนะนำให้ slice แต่ละชิ้นเล็กกว่านั้น — ประมาณ **ไม่เกิน 90 นาทีของแรงงานคน**, แยกอิสระ และตรวจได้เอง

ดังนั้นเป้าหมายไม่ใช่ยัดงานมากที่สุดลงหนึ่ง session แต่คือทำให้แต่ละ session มีโอกาสส่ง PR ที่ review ง่ายและ merge ได้สูงที่สุด

---

## 3. เลือกพื้นผิวภายใน 30 วินาที

ถามตามลำดับ:

1. **ต้องการคำตอบหรือแผนโดยไม่แก้ code หรือไม่?** → Ask Devin
2. **ต้องทำใน local working tree และเราจะคุมจังหวะเองหรือไม่?** → Devin CLI / Devin Desktop
3. **ต้องใช้ VM, browser, background execution หรือทำต่อหลังปิดเครื่องหรือไม่?** → Cloud Devin
4. **งานเริ่มจาก PR ที่มีอยู่แล้วหรือไม่?** → Devin Review; เปิด Agent เมื่อพบสิ่งที่ต้องแก้
5. **งานเริ่มจาก event, schedule หรือระบบอื่นหรือไม่?** → Automations หรือ Devin API

```mermaid
flowchart TD
    A["เริ่มจาก outcome ที่ต้องการ"] --> B{"ต้องแก้ code ตอนนี้ไหม?"}
    B -- "ยัง / ต้องสำรวจก่อน" --> ASK["Ask Devin<br/>ค้น code · วาง scope · สร้าง prompt"]
    B -- "ต้องแก้" --> C{"ควรทำบน local machine ไหม?"}
    C -- "ใช่" --> LOCAL["Devin CLI / Desktop"]
    C -- "ไม่ใช่" --> CLOUD["Cloud Devin Agent"]
    LOCAL --> H{"ต้องใช้ browser/VM<br/>หรือทำต่อเบื้องหลังไหม?"}
    H -- "ใช่" --> HANDOFF["/handoff ไป Cloud Devin"]
    H -- "ไม่" --> VERIFY["test · diff · review"]
    CLOUD --> VERIFY
    ASK --> D{"พร้อมลงมือแล้วไหม?"}
    D -- "พร้อม" --> CLOUD
    D -- "ยัง" --> ASK
    E["ticket · CI · schedule · webhook"] --> AUTO["Automation / API"]
    AUTO --> CLOUD
    VERIFY --> PR["PR + CI + human review"]
```

### Decision table

| สถานการณ์ | เริ่มที่ | เพราะอะไร |
|---|---|---|
| หา owner ของ behavior และ trace call path | Ask Devin | ค้น code พร้อม citation โดยไม่แตะ working tree |
| แก้ bug เล็กที่ reproduce บนเครื่องเราได้ | CLI | feedback loop สั้นและเห็น local state |
| ทำ frontend พร้อม browser QA | Cloud Devin หรือ Desktop | ต้อง render และดูของจริง |
| migration 200 modules ที่ pattern ซ้ำ | Ask → managed Cloud Devins | ต้องออกแบบ slice และขนานเฉพาะชิ้นอิสระ |
| PR ใหญ่จากคนหรือ agent อื่น | Devin Review | จัดกลุ่ม diff และตรวจ bug/security ก่อนอ่านเชิงลึก |
| CI fail แล้วต้องเปิด session อัตโนมัติ | Automation | event-driven พร้อม budget/invocation cap |
| สร้าง session จากระบบภายใน | API v3 | ควบคุม identity, tags, messages และผลลัพธ์เป็นโปรแกรม |

---

## 4. Onboard repo ให้พร้อมก่อนสั่งงานจริง

Environment ที่ดีเป็นคันโยกสำคัญที่สุด เพราะ Devin จะทำงานเหมือน developer: clone, install, lint, compile, run tests และเปิด app ถ้าขั้นเหล่านี้ไม่ทำงาน session จะใช้เวลาและ usage ไปกับการเดาสภาพแวดล้อม

### 4.1 เชื่อม source control แบบ least privilege

- เชื่อมเฉพาะ repository ที่จำเป็น
- เปิด branch protection บน `main`/trunk
- บังคับ required checks และ code-owner review ตามความเสี่ยง
- ใช้ bot/dedicated account เมื่อเชื่อม service ภายนอก
- แยก permission สำหรับอ่าน, สร้าง branch/PR, merge และ deploy

### 4.2 Index repository

การ index เปิดทางให้ Ask Devin และ DeepWiki เข้าใจ codebase ก่อน session เริ่ม ใช้ตรวจ:

- architecture และ dependency
- file/symbol ที่เกี่ยวข้อง
- pattern ที่ควรเลียนแบบ
- ขอบเขตของ task และจุดเสี่ยง

Index ช่วยค้น แต่ไม่แทน environment ที่ build ได้

### 4.3 ทำ environment ให้ reproducible

Cloud session ทุกตัวเริ่มจากสำเนาใหม่ของ **snapshot** เดียวกันใน organization การแก้ไฟล์ระหว่าง session ไม่ย้อนกลับไปเปลี่ยน snapshot

เลือกได้สองแนวทาง:

| วิธี | ใช้เมื่อ | จุดเด่น |
|---|---|---|
| **Declarative blueprint** | ใช้งานจริงหรือมีหลาย repo/หลายทีม | versioned, reproducible, auto-build และประกอบหลาย scope ได้ |
| **Classic interactive setup** | ทดลองเริ่มต้นหรือยังไม่พร้อมเขียน YAML | ตั้งค่าผ่าน UI และ terminal แบบทีละขั้น |

อย่างน้อย environment ต้องพิสูจน์ได้ว่า:

```text
clone repository ได้
install dependencies ได้
รัน lint/typecheck ได้
รัน focused tests และ test suite ที่จำเป็นได้
build หรือ start app ได้
เข้าถึง service จำเป็นด้วยสิทธิ์ต่ำสุดได้
```

อย่าใส่ setup ที่เปลี่ยนไปมาทุก session ไว้ใน prompt หากควรเป็น snapshot หรือ script ใน repo

### 4.4 เพิ่มคำสั่งประจำ repo

สร้าง `AGENTS.md` ที่ root และเพิ่มไฟล์ย่อยเฉพาะ directory เมื่อกติกาต่างกัน ตัวอย่างเริ่มต้น:

```markdown
# AGENTS.md

## Setup
- Install dependencies with `pnpm install --frozen-lockfile`.
- Start local services with `docker compose up -d postgres redis`.

## Checks
- Run focused tests while iterating.
- Before opening a PR, run `pnpm lint`, `pnpm typecheck`, and `pnpm test`.
- For UI changes, verify at 375px and 1440px and attach screenshots.

## Conventions
- Follow the nearest existing module before introducing a new pattern.
- Do not change public API contracts or database schemas unless the task asks for it.
- Never edit generated files; run the documented generator.

## Delivery
- Keep the diff scoped to the task.
- Report commands run, results, and any verification gaps.
```

เขียนเฉพาะสิ่งที่ repo พิสูจน์ได้และทีมต้องการจริง กฎเก่าที่ผิดเพียงบรรทัดเดียวอาจทำให้ทุก session ผิดซ้ำ

### 4.5 รัน smoke session ก่อนขยายผล

เริ่มด้วย task เล็กที่มี expected output ชัด เช่นแก้ test fixture หรือเพิ่ม unit test หนึ่งชุด แล้วตรวจว่า Devin:

- อ่านกติกาถูกชั้น
- ใช้คำสั่ง package manager ถูกตัว
- เข้าถึง dependency ที่จำเป็น
- รัน test จริง
- สร้าง diff และ PR ตาม convention

ถ้า smoke session ยังติด setup อย่ารีบแก้ด้วย prompt ยาว ให้แก้ snapshot, script หรือ `AGENTS.md` ที่เป็นต้นเหตุ

---

## 5. เขียน task contract แทน prompt กว้างๆ

เอกสาร Devin สรุปโครง prompt เป็น **What / How / Result** สำหรับงานจริงควรเพิ่ม scope, non-goals และ approval boundary เพื่อป้องกันงานล้นหรือ side effect ที่ไม่ตั้งใจ

```text
เป้าหมาย (What):
- behavior หรือผลลัพธ์สุดท้ายที่ต้องการ

บริบท:
- repo, issue, ไฟล์, component, logs, docs และ pattern อ้างอิง

ขอบเขต (How):
- สิ่งที่ให้เปลี่ยนและแนวทางที่ต้องรักษา
- constraints ด้าน compatibility, performance และ security

สิ่งที่ไม่ทำ:
- behavior, schema, dependency หรือพื้นที่ที่ห้ามแตะ

เกณฑ์เสร็จ (Result):
- test/build/lint/CI/visual flow ที่ต้องผ่าน
- artifact ที่ต้องส่ง เช่น PR, screenshot, video หรือรายงาน

ขอบเขตอำนาจ:
- ทำอะไรต่อได้เอง
- ต้องขออนุมัติก่อน deploy, merge, ส่งข้อความ, เปลี่ยนข้อมูล หรือลบสิ่งใด
```

### ตัวอย่าง: จากกว้างไปเป็นงานที่ตรวจได้

ไม่พอ:

```text
เพิ่ม user stats endpoint
```

ดีกว่า:

```text
ใน repo @Repos:acme-api ให้เพิ่ม GET /users/stats

ผลลัพธ์:
- ตอบ JSON { totalUsers, averageSignupAgeDays }
- อ่านจากตาราง users ใน PostgreSQL
- ใช้รูปแบบ response/error จาก src/controllers/orderStats.ts

ข้อจำกัด:
- ห้ามแก้ schema และ public response ของ endpoint อื่น
- ใช้ query builder และ validation library ที่มีอยู่แล้ว

ตรวจสอบ:
- เพิ่ม integration tests สำหรับฐานข้อมูลว่างและข้อมูลปกติ
- รัน pnpm test:integration user-stats และ pnpm typecheck
- เปิด PR พร้อมสรุป query, test results และไฟล์ที่เปลี่ยน
```

### Context ที่มีคุณภาพ

ลำดับที่ให้ signal ดี:

1. ไฟล์หรือตัวอย่างที่ทีมยอมรับแล้ว
2. failing test, stack trace, log และ reproduction steps
3. API/design docs เวอร์ชันที่ใช้จริง
4. invariant และ business rule ที่หาไม่ได้จาก code
5. ความชอบเชิง style ที่มีผลต่อ acceptance

ใช้ `@Repos`, `@Files`, `@Skills`, `@Playbooks`, `@Secrets` หรือ `@Sessions` เพื่อชี้บริบทโดยตรงเมื่ออยู่ใน web app อย่าแนบทั้ง repo ลง prompt หากระบบ index และ search ดึงเฉพาะสิ่งที่เกี่ยวข้องได้

### เมื่อต้อง redirect ระหว่าง session

ข้อความ redirect ที่ดีบอก evidence และ next action:

```text
หยุดแนวทางปัจจุบันก่อน: test payment_retry ยัง fail เพราะเกิด duplicate charge
ที่ services/payment/retry.ts:88 เมื่อ provider timeout หลังตัดเงินจริง

ให้ย้อนตรวจ idempotency path และเพิ่ม failing regression test ก่อนแก้ production code
ห้ามเพิ่ม retry รอบใหม่จนกว่าจะพิสูจน์ว่า request ใช้ idempotency key เดิม
```

หลีกเลี่ยง “ยังไม่ใช่ ลองใหม่” เพราะไม่มีข้อมูลให้แก้ trajectory

---

## 6. เลือก AGENTS.md, Knowledge, Skills และ Playbooks ให้ถูกชั้น

อย่าใส่คำแนะนำทุกอย่างไว้ใน prompt หรือ Knowledge ก้อนเดียว เลือกตาม scope และชนิดของข้อมูล

| สิ่งที่ต้องถ่ายทอด | ที่เก็บเหมาะสม | ตัวอย่าง |
|---|---|---|
| กติกาที่ต้องใช้ทุกครั้งใน directory | `AGENTS.md` ใน repo | setup commands, style, generated files, test policy |
| ข้อเท็จจริง/คำแนะนำของทีมที่ retrieve ตามบริบท | Knowledge | service owner, internal library caveat, deploy convention |
| ขั้นตอน repo-specific ที่ทำซ้ำ | `.agents/skills/<name>/SKILL.md` | run app, test UI, deploy staging, investigate incident |
| prompt workflow ที่ใช้ข้าม repo/ทั้งองค์กร | Playbook | dependency upgrade, ticket-to-PR, incident triage |
| toolchain และ dependency ของ VM | Blueprint / environment config | runtime, package install, services, initialization |
| credential | Secrets หรือ OIDC | API key, test login, short-lived cloud identity |
| รายละเอียดเฉพาะงานครั้งเดียว | session prompt | issue, files, acceptance criteria, non-goals |

### 6.1 AGENTS.md

ใช้เป็น README สำหรับ agent:

- เก็บใน version control และ review พร้อม code
- วางไฟล์ย่อยเมื่อคำสั่งใช้เฉพาะ subtree
- ระบุคำสั่งจริง ไม่เขียน “run tests as appropriate”
- แยก invariant สำคัญออกจาก preference
- ลบกฎที่ toolchain หรือ architecture เลิกใช้แล้ว

### 6.2 Knowledge

Knowledge เหมาะกับ tips และ context มากกว่ากระบวนการยาว:

- เขียนหนึ่งเรื่องต่อหนึ่ง item
- ตั้ง trigger description ให้เฉพาะเจาะจง
- pin เฉพาะ repo ที่เกี่ยวข้อง; pin ทุก repo เฉพาะกติกาที่ใช้จริงทุกที่
- ตรวจ auto-generated Knowledge ก่อนอนุมัติ
- ทบทวนรายการที่ Session Insights ระบุว่า misleading

Knowledge ถูก retrieve เมื่อเกี่ยวข้อง ไม่ได้ถูกยัดทั้งหมดเข้าทุก session และ Devin แสดงรายการที่ใช้ไว้ใต้ “Accessed Knowledge”

### 6.3 Skills

Skill เป็นขั้นตอนที่อยู่กับ repo และใช้มาตรฐาน `SKILL.md` ตำแหน่งแนะนำ:

```text
.agents/skills/test-before-pr/SKILL.md
```

ตัวอย่างย่อ:

```markdown
---
name: test-before-pr
description: Verify frontend changes before opening a PR.
---

## Setup
1. Start dependencies with `docker compose up -d`.
2. Start the app with `pnpm dev`.

## Verify
1. Read the diff and list affected routes.
2. Open each route at 375px and 1440px.
3. Check console errors, keyboard navigation, and broken links.
4. Run `pnpm lint`, `pnpm typecheck`, and focused tests.

## Deliver
1. Attach screenshots and exact command results to the PR.
2. Report any check that could not be run and why.
```

Skills ใช้ได้กับ agent tools หลายค่ายตาม Agent Skills standard และ Devin สามารถค้นพบอัตโนมัติหรือเรียกด้วย `@skills:test-before-pr`

### 6.4 Playbooks

Playbook เหมาะเมื่อทีมใช้ workflow เดิมซ้ำหลาย session หรือหลาย repo โครงที่ดีมี:

```text
Outcome
Required inputs
Procedure
Specifications / postconditions
Advice and references
Forbidden actions
Delivery format
```

อย่าทำ playbook สำหรับทุก task ตั้งแต่วันแรก ทำ session ให้สำเร็จก่อน ใช้ Session Insights ปรับ prompt แล้วค่อยบันทึก pattern ที่พิสูจน์แล้ว

### หลักป้องกัน context เสื่อม

- fact เปลี่ยน → อัปเดตแหล่งเดียว ไม่ copy หลายชั้น
- procedure เปลี่ยนตาม code → เก็บใน repo
- organization policy → owner และวันทบทวนต้องชัด
- ข้อมูลขัดกัน → แก้ conflict ก่อนเพิ่มของใหม่
- item ไม่เคยถูกใช้หรือทำให้หลงทาง → disable หรือลบ

---

## 7. Workflow มาตรฐานต่อหนึ่ง session

```mermaid
flowchart TD
    A["1. Scope<br/>outcome · constraints · done criteria"] --> B["2. Ground<br/>Ask Devin · files · logs · references"]
    B --> C["3. Plan<br/>approach · risks · verification"]
    C --> D["4. Execute<br/>small focused diff"]
    D --> E["5. Verify<br/>test · lint · build · browser"]
    E --> F{"หลักฐานผ่านไหม?"}
    F -- "ไม่ผ่าน" --> G["Reproduce · diagnose · correct"]
    G --> D
    F -- "ผ่าน" --> H["6. Review<br/>diff · CI · Devin Review · human"]
    H --> I{"พร้อม merge ไหม?"}
    I -- "ยัง" --> D
    I -- "พร้อม" --> J["7. Learn<br/>Insights · Knowledge · Skill"]
```

### 1. Scope

- หนึ่ง session มีหนึ่ง coherent outcome
- ระบุ non-goals และ approval boundary
- ถ้างานใหญ่ ให้กำหนด slice และ dependency graph ก่อน

### 2. Ground

- เริ่ม Ask Devin เมื่อยังไม่รู้ไฟล์หรือผลกระทบ
- ให้ failing evidence และตัวอย่าง pattern ที่ถูก
- ตรวจว่า Knowledge/Skill ที่ถูกเรียกไม่เก่า

### 3. Plan

สำหรับงานเสี่ยงหรือหลายไฟล์ ให้ Devin ส่งแผนสั้นก่อนลงมือ:

```text
ก่อนแก้ ให้สรุป root cause/approach, ไฟล์ที่จะเปลี่ยน,
invariant ที่ต้องรักษา และคำสั่งที่จะใช้พิสูจน์ผล
ถ้าต้องเปลี่ยน schema หรือ public API ให้หยุดถามก่อน
```

### 4. Execute

- เริ่มจาก regression test เมื่อแก้ bug และทำได้
- ใช้ pattern ใกล้ที่สุดใน codebase
- รักษา diff ให้เล็ก ไม่ refactor ข้างทาง
- อย่าให้ session หลายตัวแก้ไฟล์กลางเดียวกันโดยไม่มี owner

### 5. Verify

- focused tests ระหว่างทำ
- lint/typecheck/build ตาม repo
- integration/E2E เมื่อแก้รอยต่อ
- browser screenshot/video สำหรับ behavior ที่มองเห็น
- CI จาก environment ที่ใกล้ production กว่า local VM

### 6. Review

อ่านอย่างน้อย:

- final diff ไม่ใช่แค่ summary
- test changes และสิ่งที่ไม่ได้ test
- auth, data, money, concurrency และ failure paths
- dependency/config/lockfile ที่เปลี่ยนโดยไม่ตั้งใจ
- PR description เทียบกับ acceptance criteria

### 7. Learn

หลัง session สำคัญ เปิด Session Insights ดู:

- issue timeline และจุดที่ retry วน
- improved prompt
- machine/repo action items
- Knowledge ที่ช่วยหรือทำให้หลงทาง
- session size และ usage เทียบกับงานชนิดเดียวกัน

เก็บเฉพาะบทเรียนที่ใช้ซ้ำได้กลับเข้า blueprint, `AGENTS.md`, Knowledge หรือ Skill

### Git contract สำหรับ Devin

Git ไม่ใช่แค่ชุดคำสั่ง แต่เป็นเส้นทางของหลักฐาน: **working tree → staging area → local repository → remote/PR** ทุกครั้งที่ให้ Devin แก้ repo ให้ระบุว่าอยู่จุดไหนของเส้นทางนี้ และต้องส่งหลักฐานอะไรกลับมา การแยก branch, การเลือกไฟล์เข้า staging และการ review diff ทำให้เราย้อนกลับหรืออธิบายการเปลี่ยนแปลงได้โดยไม่ต้องพึ่งคำสรุปของ agent

#### Preflight: อ่านสถานะก่อนแตะไฟล์

ให้ Devin รันคำสั่งที่ไม่เปลี่ยน state ก่อนเสมอ แล้วส่งผลลัพธ์กลับมาในรายงาน:

```bash
git status --short
git branch --show-current
git log --oneline --decorate -5
git diff --stat
git diff --cached --stat
```

ถ้า working tree มีงานเดิมอยู่แล้ว ให้ถือว่างานนั้นเป็นของผู้ใช้: ห้าม reset, checkout, clean, stash หรือเขียนทับจนกว่าจะตรวจ scope และได้ approval ที่เหมาะสม หากไม่รู้ว่าไฟล์ใดเป็นของ task ให้หยุดและถาม ไม่ควรเดาจากชื่อไฟล์อย่างเดียว

#### Bootstrap: ตั้งค่า repo ใหม่โดยไม่เผลอเก็บไฟล์ลับ

ตั้ง identity ครั้งเดียวต่อเครื่อง ส่วน `git init` ทำครั้งเดียวต่อ repo และควรให้เจ้าของเครื่องเป็นผู้ยืนยันค่า identity เอง:

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global --list
```

ถ้าเป็นโฟลเดอร์ใหม่ ให้สร้างและตรวจ `.gitignore` ก่อน stage ไฟล์ เช่น `node_modules/`, `.env`, `dist/` และ `.DS_Store` จากนั้นค่อยเริ่มประวัติ:

```bash
cd <project>
git init
git branch -M main
git status --short
git add -- path/to/reviewed-file path/to/reviewed-dir/
git diff --cached --stat
git commit -m "chore: initialize repository"
```

อย่าให้ agent ใช้ `git add .` แบบอัตโนมัติใน repo ที่มีไฟล์อยู่แล้ว ให้ระบุ path หลังตรวจ `.gitignore` และ staged diff; การตั้งค่า `--global` ก็ไม่ควรถูกทำแทนผู้ใช้บนเครื่องที่มี policy จัดการ identity อยู่แล้ว

#### Remote map: fetch, pull และ push ไม่เหมือนกัน

| ต้องการ | คำสั่งที่แนะนำ | ผลลัพธ์/ข้อควรระวัง |
|---|---|---|
| ดูว่า remote ชี้ไปที่ใด | `git remote -v` | อ่านอย่างเดียว; ตรวจ URL ก่อนส่งข้อมูล |
| รับข้อมูล branch ล่าสุดโดยไม่แตะ working tree | `git fetch origin` | อัปเดต remote-tracking refs แต่ยังไม่ merge |
| รวมการเปลี่ยนแปลงแบบไม่สร้าง merge อัตโนมัติ | `git pull --ff-only origin <branch>` | ถ้า history แยกกันจะหยุดให้คนตัดสินใจ ไม่แก้ conflict เอง |
| ส่ง branch ของ task ขึ้น remote | `git push -u origin HEAD` | เป็น external write; ต้องอยู่หลัง approval และ policy ของ repo |
| ดูภาพรวม branch/commit | `git log --oneline --graph --decorate --all -20` | ใช้ยืนยัน base, divergence และลำดับ merge |

สำหรับงานที่ส่งผ่าน PR ให้สร้าง branch จาก base ที่ยืนยันแล้ว แล้ว push branch นั้นแทนการเขียน `main` โดยตรง:

```bash
git switch -c feature/<short-name>
# แก้ + test + ตรวจ staged diff
git push -u origin HEAD
```

#### Slice loop: จาก working tree ถึง PR

หนึ่ง session ควรผูกกับหนึ่ง branch และหนึ่ง PR (ถ้า repo ใช้ PR) โดยให้แต่ละขั้นมีคำสั่งและหลักฐานที่ตรวจได้:

| ช่วง | คำสั่ง/การกระทำ | หลักฐานที่ต้องส่ง |
|---|---|---|
| Scope | ยืนยัน branch, ไฟล์ที่อนุญาต และ non-goals | task contract ตรงกับ diff ที่คาดไว้ |
| Inspect | `git diff -- <paths>` และ `git diff --cached --stat` | รู้ว่าอะไร unstaged/staged ก่อนแก้ |
| Branch | `git switch -c feature/<short-name>` หรือใช้ branch ที่ผู้ดูแลกำหนด | ไม่แก้ `main`/protected branch โดยตรง |
| Implement | แก้เฉพาะ slice แล้วรัน focused checks | test/lint/typecheck ที่ fail ได้จริงเมื่อโค้ดผิด |
| Stage | `git add -- <paths>` เลือก path อย่างเจาะจง | `git diff --cached --name-only` ไม่มีไฟล์นอก scope |
| Gate | `git diff --cached --check` และอ่าน staged diff | ไม่มี whitespace error, secret, generated file หรือ debug code โดยไม่ตั้งใจ |
| Commit | `git commit -m "<imperative, one reason>"` | message อธิบายเหตุผลเดียว และ commit ไม่ปนงานอื่น |
| Publish | `git push -u origin HEAD` เมื่อได้รับอนุญาต | URL/ชื่อ branch และ commit ที่ push ตรงกับ local |
| PR | เปิด draft/PR พร้อม what, why, verification, risk และ rollback | CI, review และผู้อนุมัติตาม policy; agent ไม่ merge/deploy เอง |

ถ้า repo ต้องใช้ `git pull`, rebase หรือ merge ให้ทำตาม policy ของ repo และบันทึก base commit/ลำดับ merge ไว้ใน task contract การขนานงานควรแยก owner และ path ให้ชัด ไม่ให้หลาย session เขียน shared config หรือ lockfile พร้อมกัน

#### Contract ที่คัดลอกไปใช้ได้

```text
Git contract:
- branch/base commit: [ชื่อ branch / base ที่อนุญาต]
- allowed paths: [ไฟล์หรือโฟลเดอร์]
- preserve: [งานที่มีอยู่แล้วและ invariant สำคัญ]
- commit policy: [หนึ่งเหตุผลต่อ commit / ห้าม amend หลัง push]
- remote/PR policy: [ห้าม push, merge หรือ deploy จนกว่าจะได้รับอนุญาต]
- forbidden: [reset --hard, clean -fd, secret files, generated artifacts]
- evidence: [คำสั่ง test, git diff --check, PR link, screenshot/log]
```

#### Recovery matrix: แก้พลาดโดยไม่ทำประวัติพัง

ถามก่อนเสมอว่า commit ถูก push แล้วหรือยัง และการแก้ไขนั้นต้องเก็บไว้หรือไม่:

| อาการ | ทางเลือกที่ปลอดภัยกว่า | ข้อควรระวัง |
|---|---|---|
| เผลอ stage ไฟล์ผิด | `git restore --staged -- <path>` | เอาออกจาก staging แต่ยังเก็บการแก้ใน working tree |
| ต้องการทิ้งการแก้ที่ยังไม่ commit | สำรอง/ตรวจ diff ก่อน แล้วจึง `git restore -- <path>` | คำสั่งนี้ลบการแก้ของ path นั้น; ต้องยืนยัน target ก่อน |
| commit ล่าสุดผิดและยังไม่ push | อ่าน `git show --stat HEAD`; amend ได้เมื่อเป็น branch ส่วนตัว | ห้าม amend ประวัติที่คนอื่นดึงไปแล้ว |
| commit ที่ push แล้วต้องหักล้าง | `git revert <commit>` | สร้าง commit ใหม่ รักษาประวัติร่วมให้ตรวจสอบได้ |
| merge/rebase conflict | `git status` → แก้ marker → `git diff --check` → test → `git add` → continue/commit | ถ้าไม่แน่ใจให้หยุดและส่งรายการไฟล์ที่ conflict |
| ไม่รู้ว่า state ปัจจุบันคืออะไร | เก็บ `git status`, `git log` และ diff แล้วถามผู้ดูแล | ห้ามลอง `reset`, `clean` หรือ checkout แบบกว้างเพื่อ “แก้ให้หาย” |

`git reset --hard`, `git clean -fd`, `git checkout -- .` และ `git restore .` เป็นคำสั่งที่อาจทำให้ข้อมูลหาย ควรอยู่นอก default permission ของ Devin และใช้ได้ต่อเมื่อระบุ target, สำรองหลักฐาน และได้รับ approval แล้วเท่านั้น

#### PR gate สำหรับงานที่ Devin ส่งมอบ

ก่อนส่งให้ human review ให้ Devin เติมข้อมูลนี้ใน PR หรือ handoff:

```text
Summary: เปลี่ยนอะไรและทำไม
Scope: ไฟล์/โมดูลที่เปลี่ยน และสิ่งที่ไม่เปลี่ยน
Verification: คำสั่ง/flow ที่รัน + ผลจริง
Risk: จุดเสี่ยง, migration หรือ external state ที่เกี่ยวข้อง
Rollback: revert commit หรือขั้นตอนกู้คืนที่ใช้ได้
```

หลักสำคัญคือ **commit เป็น checkpoint ไม่ใช่ใบอนุญาต merge**: การ push, merge, deploy, เปลี่ยน remote หรือแก้ประวัติ shared branch ต้องอยู่หลัง approval boundary ของทีมเสมอ

---

## 8. ใช้ Devin CLI และ handoff อย่างปลอดภัย

### 8.1 ติดตั้ง

macOS ผ่าน Homebrew:

```bash
brew install --cask devin-cli
```

หรือใช้ installer ทางการบน macOS/Linux/WSL:

```bash
curl -fsSL https://cli.devin.ai/install.sh | bash
```

สำหรับ production workstation ที่มี policy เข้ม ให้ตรวจ installer และวิธี distribution ขององค์กรก่อนรัน pipe-to-shell

### 8.2 คำสั่งหลัก

```bash
# interactive session ใน directory ปัจจุบัน
devin

# interactive พร้อม prompt เริ่มต้น
devin -- fix the failing auth refresh test and verify it

# single-turn สำหรับ script/stdout
devin -p "summarize the current diff and list correctness risks"

# กลับเข้า session ล่าสุดของ directory นี้
devin --continue

# เลือก session เก่าที่จะ resume
devin --resume
```

ใน session:

```text
/ask <question>   ถามโดยไม่แก้ code
/plan             เข้า Plan mode
/model            เลือก model
/mode             ดูหรือเปลี่ยน permission mode
/compact          บีบ conversation context
/handoff          ส่งงานต่อไป Cloud Devin
```

พิมพ์ `@` เพื่อแนบ local file/directory เป็น context

### 8.3 Permission modes

| Mode | พฤติกรรมโดยย่อ | ใช้เมื่อ |
|---|---|---|
| **Normal** | read-only ใน workspace อัตโนมัติ; write/execute ถาม | เริ่ม repo ใหม่หรืองานเสี่ยง |
| **Accept Edits** | edit ใน workspace อัตโนมัติ; shell ยังถาม | coding loop ทั่วไปที่เราติดตามอยู่ |
| **Smart** | edit อัตโนมัติ; model อนุมัติ action ที่เห็นว่าปลอดภัย | ลด prompt โดยยังคงด่านสำหรับ high-risk; availability อาจต่างกัน |
| **Autonomous + sandbox** | shell ทำงานใน OS-level sandbox พร้อม network/file controls | unattended local task ที่ต้อง containment |
| **Bypass** | auto-approve ทุก tool call ภายใต้ policy องค์กร | เฉพาะ environment ที่แยกและยอมรับความเสี่ยงได้จริง |

ค่าเริ่มต้นที่ปลอดภัยคือ Normal หรือ Accept Edits อย่าใช้ Bypass เพื่อแก้ความรำคาญจาก permission prompt; ปรับ permission rule ให้เจาะจงหรือใช้ sandbox

### 8.4 Model selection

เอกสาร CLI แนะนำ **Adaptive** สำหรับผู้ใช้ส่วนใหญ่ เพราะ router เลือก model ตามงาน หากต้อง pin:

```bash
devin --model opus -- refactor this module
devin --model swe -- fix this straightforward lint failure
```

```text
/model opus
/model gpt
/model swe
```

Aliases อย่าง `opus`, `gpt`, `swe`, `codex` และ `gemini` ชี้ไปเวอร์ชันล่าสุดของ family จึงควรรัน regression checks เมื่อ behavior สำคัญเปลี่ยน อย่าเลือก model แพงที่สุดทุกงานโดยไม่วัดผล

### 8.5 Handoff ไป cloud

เมื่อ task ต้องใช้ VM, browser, Docker build, long-running process หรือทำต่อหลังปิด laptop:

```text
/handoff fix the flaky integration tests in CI and open a PR
```

Handoff ส่ง conversation context, repo/branch และ **uncommitted diff** ไปด้วย ก่อนส่งให้ตรวจ:

```bash
git status --short
git diff --stat
git diff
```

Commit, stash หรือเอางานนอก scope ออกจาก working tree ก่อน handoff อย่าส่ง secret ที่อยู่ใน untracked file หรือ diff

### 8.6 CLI subagents

ใช้ subagent เมื่อ subtask แยกบริบทได้จริง เช่น:

- explore auth flow แบบ read-only
- รัน test suite แยกส่วน
- ตรวจหลาย package ที่ไม่แก้ไฟล์ชนกัน
- ให้ independent review ของ design/diff

Subagent แต่ละตัวมี context และ usage ของตัวเอง งาน background ใช้ได้เฉพาะ permission ที่อนุมัติไว้แล้ว ส่วนงานแก้ code โดยทั่วไปใช้ model เดียวกับ parent จึงเพิ่มต้นทุนเร็ว การแตก agent ไม่ใช่ตัวแทนของการแตก requirement

---

## 9. ขนานงานอย่างมีโครงสร้าง

จุดแข็งของ Cloud Devin คือทำ isolated slices หลายชิ้นพร้อมกัน แต่ความเร็วจะกลายเป็น queue review และ merge conflict หากแบ่งไม่ดี

### Slice ที่ดี

แต่ละ slice ควรมี:

```text
input ชัด
ขอบเขตไฟล์/โมดูลชัด
ไม่รอการตัดสินใจจาก slice อื่น
backwards-compatible หรือมีลำดับ dependency ชัด
test/build/CI ตัดสิน pass/fail ได้เอง
PR เล็กพอให้คน review
```

ตัวอย่าง migration:

```text
ไม่ดี:
  ย้ายทั้ง monorepo จาก JavaScript เป็น TypeScript ในหนึ่ง session

ดีกว่า:
  Phase 0  กำหนด tsconfig, conversion pattern และ regression gate
  Slice A  package auth
  Slice B  package notifications
  Slice C  package reporting
  Slice D  package admin-ui
  Final    cross-package integration และ cleanup
```

### Parallel หรือ sequential

| สภาพงาน | วิธี |
|---|---|
| packages แยกและ test แยก | parallel sessions |
| schema → service → UI | sequential หรือ stacked PRs |
| อ่านหลายพื้นที่เพื่อออกแบบ | parallel read-only exploration แล้ว owner คนเดียวสรุป |
| ทุกงานแก้ shared config/lockfile | ทำฐานร่วมก่อน แล้วค่อย fan out |
| acceptance criteria ยังไม่นิ่ง | อย่าเพิ่งขนาน; ใช้ Ask/plan ก่อน |

### Guardrails สำหรับ fan-out

- ให้หนึ่ง session เป็น owner ของหนึ่ง branch/PR
- ห้ามสอง session แก้ slice เดียวกันโดยไม่ตั้งใจ
- กำหนด base commit และ merge order
- ใช้ tag ตั้งชื่อ phase/slice ให้ค้นและวัดผลได้
- จำกัด usage ต่อ session และจำนวน invocation ของ automation
- รอทุก slice ผ่าน CI และ human review ก่อนรวม
- ทดสอบ integration หลัง merge แม้แต่ละ slice ผ่านเอง

ถ้างานใหญ่แต่มี dependency เป็นชั้น ใช้ **stacked PRs** เพื่อแยก schema, service และ UI เป็น reviewable layers แทน PR เดียวขนาดใหญ่ ฟีเจอร์ stacked PR ปัจจุบันรองรับ GitHub.com เท่านั้น

---

## 10. พิสูจน์งานก่อน merge

“Devin บอกว่าเสร็จ” เป็นสถานะของ agent ไม่ใช่หลักฐานว่า behavior ถูก

### Verification ladder

```text
1. Static     lint · format · typecheck · compile
2. Focused    unit/integration test ที่ครอบคลุมสิ่งเปลี่ยน
3. Regression test suite และ CI ที่เกี่ยวข้อง
4. Runtime    start app · endpoint · browser · mobile viewport
5. Review     final diff · bug/security review · human approval
```

เลือกอย่างน้อยหนึ่ง check ที่จะ fail หาก implementation ผิดจริง Typecheck อย่างเดียวไม่พิสูจน์ business behavior และ video อย่างเดียวไม่แทน regression suite

### งาน UI

สั่งให้ครบ:

- start app ด้วยคำสั่งจริง
- เปิด flow หลักตั้งแต่ต้นจนจบ
- ตรวจ console/network errors
- ทดสอบ keyboard และ accessible names ที่สำคัญ
- ดู viewport ตาม acceptance criteria
- แนบ screenshot หรือ video เป็นหลักฐาน

Cloud Devin สามารถเข้า testing mode หลังสร้าง PR เพื่อวาง test plan, รัน browser flow และส่ง video recording แต่ recording ถูกออกแบบเป็น focused sanity check หากต้องการ coverage กว้างให้ใช้ automated tests และ CI

### Devin Review

ใช้ Devin Review เพื่อ:

- จัด related changes ให้อ่านตาม logic
- แยก code move/copy ออกจากการเปลี่ยน behavior
- หา bug และ security finding
- ถามผลกระทบโดยอ้าง codebase
- ส่ง comment หรือขอให้ Agent เสนอ patch

แต่ reviewer ยังต้องตรวจ:

- requirement และ product intent
- authorization/tenant/data invariants
- migration/rollback
- test ที่อาจ assert behavior ผิด
- generated code, dependency และ supply-chain impact
- สิ่งที่ diff ไม่แสดง เช่น runtime config และ external state

### Definition of done ที่ใช้ซ้ำได้

```text
- acceptance criteria ทุกข้อเชื่อมกับหลักฐานหนึ่งชิ้น
- focused checks และ required CI ผ่าน
- runtime flow สำคัญถูกทดสอบ
- final diff ไม่มีงานนอก scope
- PR อธิบาย what/why/risk/verification
- มี approval จาก owner ที่เหมาะกับ blast radius
- มี rollback/recovery เมื่อการเปลี่ยนย้อนยาก
```

---

## 11. เชื่อม Devin เข้ากับ SDLC, automation และ API

### 11.1 Native integrations

| กลุ่ม | ระบบ | ใช้ทำอะไร |
|---|---|---|
| Source control | GitHub, GitLab, Bitbucket, Azure DevOps | repo access, branch, PR/MR, CI และ review comments |
| Communication | Slack, Microsoft Teams | เริ่ม session จากบทสนทนาและรับ status ใน thread |
| Project management | Linear, Jira | เปลี่ยน ticket เป็น session/PR และอัปเดตงาน |
| External tools | MCP Marketplace | monitoring, database, docs, design และ internal tools |

ต่อ integration เมื่อมันนำ evidence ที่จำเป็นเข้ามา ไม่ใช่ต่อทุกระบบเผื่อไว้ และจำกัด scope ของ account/token ให้ตรงงาน

### 11.2 Automation

Automation มีสามส่วน:

```text
Trigger     event เช่น Slack message, CI failure, Linear label, schedule, webhook
Condition   ตัวกรอง repo/channel/label/status/payload
Action      start session, message session, triage monitor หรือ notification
```

ตัวอย่างที่มี ROI สูง:

- CI fail บน repo ที่เลือก → Devin reproduce, แก้, push branch เดิม
- issue ติด label `devin-ready` → ใช้ playbook ticket-to-PR
- reaction 🚨 ใน incident channel → เปิด read-only investigation
- schedule รายสัปดาห์ → dependency scan/report โดยไม่ merge อัตโนมัติ

ก่อนเปิด automation:

- รัน prompt ด้วยมือจนผ่านหลายตัวอย่าง
- กำหนด event filter ให้แคบ
- ตั้ง ACU/session budget และ invocation limit
- ระบุ side effect ที่ห้าม
- กำหนด owner, notification และ kill switch
- ทดสอบ duplicate event และ retry
- เริ่มใน propose/draft mode ก่อน auto-fix หรือ merge

### 11.3 Devin API v3

API ปัจจุบันใช้ service user และ Bearer key ที่ขึ้นต้นด้วย `cog_` สำหรับ automation ส่วนใหญ่ให้ role **Member**; ใช้ Admin เฉพาะเมื่อจำเป็นต้องจัดการ organization หรือ impersonate session

```bash
export DEVIN_API_KEY="cog_your_key_here"
export DEVIN_ORG_ID="your_org_id"

curl -X POST "https://api.devin.ai/v3/organizations/$DEVIN_ORG_ID/sessions" \
  -H "Authorization: Bearer $DEVIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Fix issue #42. Reproduce first, add a regression test, and open a draft PR. Do not deploy."
  }'
```

ส่งคำแนะนำเพิ่มให้ session ที่กำลังทำงาน:

```bash
export DEVIN_SESSION_ID="your_session_id"

curl -X POST \
  "https://api.devin.ai/v3/organizations/$DEVIN_ORG_ID/sessions/$DEVIN_SESSION_ID/messages" \
  -H "Authorization: Bearer $DEVIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message":"Also run the focused authorization tests before opening the PR."}'
```

Production integration ควรเพิ่ม:

- secret manager และ key rotation
- request timeout/retry/backoff ที่ไม่สร้าง session ซ้ำ
- idempotency/deduplication ฝั่ง workflow
- session tags และ attribution
- polling/webhook state machine ที่รับ `exit`, `error`, `suspended`
- logging ของ prompt/playbook/version/result/usage
- maximum budget และ human escalation

v1/v2 ยังอยู่ในช่วง deprecation และไม่ได้รับ feature ใหม่ เริ่ม integration ใหม่ที่ v3 และอ่าน migration guide ก่อนย้ายระบบเดิม

---

## 12. Security, secrets และ approval boundaries

Devin มี shell, browser, source access และอาจเชื่อม production tools ได้ จึงต้องออกแบบเป็น privileged automation ไม่ใช่ chatbot ธรรมดา

### 12.1 Least privilege

- ให้เฉพาะ repo, branch, environment และ tool ที่ task ต้องใช้
- แยก permission อ่าน, propose, write, merge, deploy และ admin
- ใช้ branch protection และ required review แม้ agent มีสิทธิ์ push
- ใช้ service user/dedicated account แทนบัญชีส่วนตัว
- จำกัด network/domain และ filesystem ด้วย sandbox/policy เมื่อใช้ CLI
- ทบทวนสิทธิ์ของ MCP/native integration เป็นระยะ

### 12.2 Secrets

| Scope | ใช้เมื่อ | ระวัง |
|---|---|---|
| Organization/global | ทุกคนและทุก session ใน org ต้องใช้จริง | สมาชิกทุกคนเรียกใช้ได้; admin เท่านั้นที่เห็น/แก้ |
| Personal | credential ผูกกับผู้ใช้คนเดียว | ใช้ได้เฉพาะ session ที่เจ้าของสร้าง |
| Repository | ใช้กับ repo เดียว | จัดผ่าน environment config; อย่าฝังใน snapshot/file |
| Session-specific | ใช้ครั้งเดียวหรือทดลอง | ไม่เก็บสำหรับ session ถัดไป |

กฎปฏิบัติ:

- ไม่ paste secret ลง prompt, issue, PR หรือ log
- ให้ credential สั้นที่สุดทั้งเวลาและ scope
- แยก dev/staging/prod และติด note ว่าใช้ที่ใด
- สร้าง session ใหม่หลังเพิ่ม persisted secret เพราะ session เดิมอาจไม่เห็นค่าใหม่
- ห้ามใช้ TOTP หรือ cookie ของบัญชีส่วนตัวกับ agent
- ตรวจว่า test output และ screenshot ไม่เผย PII/token

สำหรับ cloud provider ให้ใช้ **OIDC workload identity** เมื่อทำได้: session รับ short-lived identity token แล้วแลก temporary credential ตาม trust policy แทนเก็บ static API key

### 12.3 Treat external content as untrusted

ข้อความจากเว็บ, issue, PR comment, Slack, docs และ dataset อาจมี prompt injection หรือคำสั่งพา agent ออกนอก scope:

- prompt หลักต้องบอกว่า external content เป็นข้อมูล ไม่ใช่ authority
- automation ต้อง filter source, author และ payload
- ห้าม exfiltrate code/secrets ไป URL หรือ tool ที่ข้อความภายนอกสั่ง
- production action ต้องอิง allowlist และ explicit approval
- Enterprise สามารถใช้ AI Guardrails เพื่อ log, warn, block หรือ kill session เมื่อพบ policy violation

### 12.4 Approval matrix

| Action | ค่าเริ่มต้นที่แนะนำ |
|---|---|
| อ่าน code/log และเสนอแผน | ทำต่อได้ |
| แก้ไฟล์ใน feature branch | ทำต่อได้เมื่อ scope ชัด |
| เปิด draft PR | ทำต่อได้ถ้า workflow อนุญาต |
| เพิ่ม dependency หรือเปลี่ยน lockfile มาก | แจ้ง/ขออนุมัติตาม policy |
| เปลี่ยน schema, auth, permission, billing | plan + review เฉพาะทาง |
| merge, deploy, rotate secret, modify production data | human approval |
| ลบข้อมูล, ส่งข้อความสาธารณะ, ซื้อ/จ่ายเงิน | explicit approval ต่อ action และมี recovery เมื่อทำได้ |

Safety feature ไม่แทน threat model, review และ rollback ของระบบเราเอง

---

## 13. วัด usage และต้นทุนจากงานที่สำเร็จ

### แผน self-serve ณ วันที่อัปเดต

| Plan | ราคาเริ่มต้น | เหมาะกับ |
|---|---:|---|
| Free | $0 | ทดลองแบบ usage จำกัด |
| Pro | $20/เดือน | ผู้ใช้คนเดียวที่ใช้เป็นประจำ |
| Max | $200/เดือน | power user ที่ต้องการ weekly quota มากขึ้น |
| Teams | $80/เดือนสำหรับ team plan + $40/เดือนต่อ full dev seat | ทีมไม่จำกัดจำนวนสมาชิก; มี flex seats ได้ไม่จำกัด |

หน้า pricing สาธารณะระบุสูตร Teams ตามตารางด้านบน ขณะที่หน้า billing mechanics ใน Docs ยังอธิบายเป็น **$80/month minimum** ซึ่ง full seats บางจำนวนถูกนับรวมกับขั้นต่ำ ทั้งสองหน้าจึงยังไม่สอดคล้องกันในวันที่อัปเดตนี้ หากจะซื้อหรือคำนวณงบ ให้ยึดยอด checkout/หน้า plan ในบัญชีและยืนยันกับ Cognition แทนการอนุมานจากคู่มือนี้ Flex seat ไม่มีค่าประจำแต่ใช้ shared on-demand credits

Enterprise วัดด้วย **Agent Compute Units (ACUs)** ตาม order form ส่วน self-serve ใช้ quota ที่รวมใน plan ก่อน แล้วจึงหัก prepaid on-demand credits

### อะไรทำให้ usage เพิ่ม

- ความซับซ้อนและจำนวน action ของ agent
- context/codebase และจำนวนไฟล์ที่แตะ
- session และ conversation ที่ยาว
- retry/dead end และ feedback หลายรอบ
- browser/code execution, VM และ network
- model และ subagents ใน local products

การรอคำตอบ รอ test run การ setup/clone และสถานะ sleep โดยทั่วไปไม่กิน usage ของ cloud session ตามเอกสาร billing ปัจจุบัน ดังนั้นอย่าหยุด test เพียงเพื่อประหยัด สิ่งที่แพงกว่าคือ session ที่วนเพราะไม่มี verification

### Metric ที่ควรใช้

```text
cost per accepted PR = usage ทั้งหมด / PR ที่ผ่าน review และ merge ได้

time to trusted result = เวลาตั้งแต่มอบหมาย
                       ถึง CI + review + runtime evidence ครบ
```

ติดตามอย่างน้อย:

- task/session success rate
- first-pass CI pass rate
- human correction และ review time
- regression/revert rate
- usage ต่อ category และต่อ accepted PR
- session size (XS/S/M/L/XL) และจำนวนข้อความแก้ทาง
- automation invocation/failure/duplicate rate

### ลำดับลดต้นทุนที่ไม่ลดคุณภาพ

1. ทำ environment ให้พร้อม เพื่อตัด setup/retry ซ้ำ
2. ทำ task ให้ชัดและเล็กลง
3. ให้ไฟล์/reference/verification ที่ตรงจุด
4. แยก Knowledge ที่กว้างหรือขัดกัน
5. ใช้ Ask/plan ก่อนงานกำกวม
6. ใช้ model/router ที่คุ้มกับงานและวัดจากผลจริง
7. ใช้ subagent/parallelism เฉพาะงานที่ขนานได้
8. ตั้ง automation budget และ invocation cap
9. ปิดหรือแก้ playbook/automation ที่สร้าง PR ไม่ผ่านเกณฑ์

โมเดลหรือ session ที่ดูถูกแต่สร้างงาน review ซ้ำอาจแพงกว่าตัวเลือกที่สำเร็จตั้งแต่รอบแรก

---

## 14. เคสใช้งานพร้อม prompt

### 14.1 แก้ bug ที่ยังไม่รู้ root cause

```text
เป้าหมาย:
- หาสาเหตุและแก้ bug ที่ refresh token ทำให้ผู้ใช้หลุดหลัง idle 30 นาที

หลักฐาน:
- error จาก production อยู่ใน @Files:logs/auth-incident.txt
- reproduction steps อยู่ใน issue AUTH-248
- flow ที่ใกล้เคียงอยู่ใน tests/auth/session-expiry.test.ts

วิธีทำ:
1. reproduce ก่อนและบันทึก failing path
2. trace request จาก middleware ถึง token store
3. เพิ่ม regression test ที่ fail ด้วยสาเหตุจริง
4. ทำ minimal fix โดยไม่เปลี่ยน token TTL หรือ public API

เกณฑ์เสร็จ:
- regression test ผ่าน
- auth test suite และ typecheck ผ่าน
- สรุป root cause, mechanism, diff และคำสั่งที่รันใน draft PR

ห้าม deploy หรือ merge
```

### 14.2 Frontend จาก design

```text
Implement Pricing Section จาก Figma frame ที่แนบ

ใช้:
- tokens จาก tailwind.config.ts
- Card และ Button จาก src/components/ui
- copy ตาม design ห้ามแต่งข้อความใหม่

ต้องรองรับ:
- 375px, 768px, 1440px
- keyboard navigation และ visible focus
- reduced motion

ตรวจด้วย:
- pnpm lint, pnpm typecheck, component tests
- เปิดหน้าใน browser ทุก viewport
- ไม่มี console error หรือ horizontal scroll
- แนบ screenshot before/after และ video ของ billing toggle

ห้ามเปิด PR จน runtime checks ผ่าน; ห้าม deploy
```

### 14.3 Migration แบบ slice

```text
เปลี่ยน package packages/reporting จาก JavaScript เป็น TypeScript
นี่คือหนึ่ง slice ของ migration; ห้ามแตะ package อื่นนอกจาก import fix ที่จำเป็น

Baseline:
- tsconfig.base.json ถูกกำหนดแล้ว ห้ามแก้
- ใช้ packages/notifications เป็น before/after reference
- behavior และ public exports ต้องเหมือนเดิม

ตรวจ:
- pnpm --filter reporting typecheck
- pnpm --filter reporting test
- pnpm test:integration reports
- ตรวจ downstream imports ด้วย repo typecheck

ส่งหนึ่ง PR และรายงานไฟล์ที่ยังใช้ any พร้อมเหตุผล
```

### 14.4 CI automation

```text
เมื่อ check run ชื่อ integration-tests จบด้วย failure บน repo acme/api:

1. เริ่ม session ที่ branch ของ PR เดิม
2. อ่าน failing job log และ reproduce ก่อนแก้
3. แก้เฉพาะเมื่อ failure มาจาก code ใน PR
4. ถ้าเป็น flaky infra หรือ secret/access issue ให้รายงานโดยไม่ patch
5. รัน focused test แล้ว push fix ไป branch เดิม

ห้ามเปลี่ยน workflow, secret, branch protection หรือ merge PR
จำกัดหนึ่ง session ต่อ PR commit SHA และแจ้งเจ้าของ PR เมื่อจบ
```

### 14.5 Codebase Q&A โดยไม่แก้ไฟล์

ใช้ Ask Devin หรือ CLI `/ask`:

```text
อธิบายว่า invoice total ถูกคำนวณและ persist ที่ใด

- trace ตั้งแต่ API request ถึง database write
- แยก subtotal, discount, tax และ rounding
- อ้างไฟล์และ symbol ของทุกข้อสรุป
- ระบุ test ที่คุ้มครอง invariant และช่องว่างที่ยังไม่มี test
- ห้ามแก้ code หรือสร้าง PR
```

---

## 15. สัญญาณว่าระบบหรือวิธีมอบหมายงานผิด

### แก้ prompt/scope

| สัญญาณ | สาเหตุที่เป็นไปได้ | ทำอะไรต่อ |
|---|---|---|
| Devin ถามกลับหลายรอบ | initial prompt ขาด decision/context | รวมคำตอบเป็น task contract ใหม่ |
| implementation ถูก syntax แต่ผิด intent | acceptance criteria ไม่สะท้อน business rule | เพิ่ม invariant และตัวอย่าง input/output |
| refactor นอก scope | non-goals/ขอบเขตไฟล์ไม่ชัด | ระบุสิ่งที่ห้ามและให้ตรวจ diff ก่อน PR |
| งานเดียวกลายเป็น session L/XL | task ใหญ่หรือ retry วน | อ่าน Insights แล้ว split เป็น slices |

### แก้ environment/context

| สัญญาณ | สาเหตุที่เป็นไปได้ | ทำอะไรต่อ |
|---|---|---|
| ติด install ทุก session | snapshot/blueprint ไม่พร้อม | แก้ environment กลาง |
| ใช้ package manager หรือ command ผิด | `AGENTS.md`/Skill ขาดหรือเก่า | แก้ไฟล์ version-controlled |
| Knowledge ไม่ถูกเรียก | trigger กว้าง/คลุมเครือหรือไม่ได้ pin | ปรับ trigger และ scope |
| Devin ทำตามกฎเก่า | Knowledge/Playbook ขัดกับ repo | disable, deduplicate และแก้ owner/source |
| app เปิดไม่ได้แต่ unit test ผ่าน | runtime dependency/secret ไม่พร้อม | เพิ่ม setup และ smoke test |

### แก้ verification/workflow

| สัญญาณ | สาเหตุที่เป็นไปได้ | ทำอะไรต่อ |
|---|---|---|
| PR ดูดีแต่ CI พัง | agent ไม่รัน check เดียวกับ CI | ทำ Skill ก่อน PR และ align environment |
| screenshot สวยแต่ flow ใช้ไม่ได้ | ไม่มี E2E/interaction criteria | ระบุ user journey และ state ที่ต้องตรวจ |
| migration แต่ละ PR ผ่านแต่รวมแล้วพัง | ไม่มี integration gate | เพิ่ม phase รวมและ test หลัง merge |
| review queue โตเร็วกว่างาน merge | parallelism มากเกิน capacity | ลด fan-out และจำกัด WIP |
| automation ยิง session ซ้ำ | event ไม่มี dedupe/limit | key ด้วย event ID/SHA และตั้ง invocation cap |

### อย่าแก้ด้วยวิธีลัดผิดปัญหา

- อย่าเพิ่ม prompt ยาว เมื่อ environment คือปัญหา
- อย่าเพิ่ม agent เมื่อ tasks ชนไฟล์กัน
- อย่าเพิ่มสิทธิ์ เมื่อคำสั่งไม่จำเป็นต้องทำ side effect
- อย่าเพิ่ม model cost เมื่อ acceptance criteria ยังว่าง
- อย่าเชื่อ summary เมื่อ diff/test/runtime evidence ขัดกัน
- อย่าเก็บทุกบทเรียนเป็น Knowledge เมื่อควรแก้ script หรือ code

---

## 16. Cheat sheet

### ก่อน session แรกของ repo

- [ ] เชื่อม SCM เฉพาะ repo ที่จำเป็น
- [ ] รัน `git status --short`, บันทึก branch/base commit และยืนยันว่าไม่มีงานผู้ใช้ถูกเขียนทับ
- [ ] ระบุ owner ของ branch, allowed paths, commit policy และ PR/remote approval
- [ ] เปิด branch protection และ required checks
- [ ] index repo สำหรับ Ask Devin/DeepWiki
- [ ] snapshot build สำเร็จ
- [ ] install, lint, typecheck, test และ start app ได้
- [ ] มี `AGENTS.md` ที่คำสั่งเป็นปัจจุบัน
- [ ] secrets แยก scope และ OIDC เมื่อทำได้
- [ ] smoke task เล็กผ่านตั้งแต่ prompt ถึง PR

### ก่อนกด Start

- [ ] outcome เดียวและขอบเขตชัด
- [ ] ระบุ repo/branch/files/reference
- [ ] มี non-goals และ invariant
- [ ] มี exact verification commands/flows
- [ ] ระบุ artifact ที่ต้องส่ง
- [ ] ระบุ action ที่ต้องขอ approval
- [ ] ถ้าเกิน 3 ชั่วโมง มีแผน split

### Prompt สั้นที่นำไปใช้ได้

```text
ใน [repo/พื้นที่] ให้ [outcome]

ใช้ [file/pattern/docs] เป็น reference
รักษา [invariants/compatibility]
ห้าม [non-goals/destructive or external actions]

เสร็จเมื่อ:
- [focused test]
- [lint/typecheck/build/CI]
- [runtime behavior]

ส่ง [draft PR/report/screenshots/video] พร้อมคำสั่งและผลตรวจจริง
ถ้าต้อง [schema/API/deploy/merge/data change] ให้หยุดถามก่อน
```

### คำสั่ง CLI เร็ว

```bash
# เริ่ม interactive
devin

# เริ่มพร้อม prompt
devin -- inspect the failing test, fix the root cause, and verify it

# single-turn
devin -p "review the current diff for correctness and security risks"

# resume
devin --continue
devin --resume
```

```text
/ask <question>
/plan
/model
/mode accept-edits
/handoff continue this task in the cloud and open a draft PR
```

### ก่อน merge

- [ ] อ่าน final diff
- [ ] `git diff --check` ผ่าน และตรวจรายชื่อไฟล์เทียบ base ด้วย `git diff --name-only <base>...HEAD` (หรือ `--cached` ก่อน commit)
- [ ] focused tests ผ่าน
- [ ] required CI ผ่าน
- [ ] runtime flow สำคัญผ่าน
- [ ] dependency/schema/auth/data effects ถูก review
- [ ] PR scope ตรง task contract
- [ ] ไม่มี secret/PII ใน code, log หรือ attachment
- [ ] ไม่มี generated artifact หรือ debug code ที่ไม่ตั้งใจถูก commit
- [ ] owner ที่เหมาะสมอนุมัติ
- [ ] rollback/recovery พร้อมเมื่อจำเป็น

### กฎทอง

> **คุณภาพของ Devin ขึ้นกับความสามารถในการตรวจงาน มากพอๆ กับความสามารถในการสั่งงาน**

และเมื่อจะ scale:

> **ขนานจำนวน slices ที่เป็นอิสระ ไม่ใช่จำนวน agents ที่เปิดได้**

---

## 17. แหล่งอ้างอิงทางการ

### เริ่มต้นและเลือกงาน

- [Introducing Devin](https://docs.devin.ai/get-started/devin-intro)
- [Your First Session](https://docs.devin.ai/get-started/first-run)
- [When to Use Devin](https://docs.devin.ai/essential-guidelines/when-to-use-devin)
- [Instructing Devin Effectively](https://docs.devin.ai/essential-guidelines/instructing-devin-effectively)
- [Good vs. Bad Instructions](https://docs.devin.ai/essential-guidelines/good-vs-bad-instructions)
- [Best Practices for scaled use cases](https://docs.devin.ai/use-cases/best-practices)

### Onboarding และบริบท

- [Environment configuration](https://docs.devin.ai/onboard-devin/environment)
- [Declarative blueprints](https://docs.devin.ai/onboard-devin/environment/blueprints)
- [Index a Repository](https://docs.devin.ai/onboard-devin/index-repo)
- [AGENTS.md](https://docs.devin.ai/onboard-devin/agents-md)
- [Knowledge onboarding](https://docs.devin.ai/onboard-devin/knowledge-onboarding)
- [Knowledge](https://docs.devin.ai/product-guides/knowledge)
- [Skills](https://docs.devin.ai/product-guides/skills)
- [Creating Playbooks](https://docs.devin.ai/product-guides/creating-playbooks)

### การทำงานและตรวจสอบ

- [Ask Devin](https://docs.devin.ai/work-with-devin/ask-devin)
- [Testing & Video Recordings](https://docs.devin.ai/work-with-devin/testing-and-recordings)
- [Devin Review](https://docs.devin.ai/work-with-devin/devin-review)
- [Stacked PRs](https://docs.devin.ai/work-with-devin/stacked-prs)
- [Session Insights](https://docs.devin.ai/product-guides/session-insights)

### Git workflow ที่ใช้เป็นฐาน

- [Git Field Guide — zgame555/how-to-use-git](https://github.com/zgame555/how-to-use-git)
- [Git Documentation](https://git-scm.com/docs)

### CLI, integrations และ API

- [Devin CLI quickstart](https://docs.devin.ai/cli/index)
- [CLI essential commands](https://docs.devin.ai/cli/essential-commands)
- [CLI models](https://docs.devin.ai/cli/models)
- [CLI permissions](https://docs.devin.ai/cli/reference/permissions)
- [CLI subagents](https://docs.devin.ai/cli/subagents)
- [Hand off to cloud Devins](https://docs.devin.ai/cli/handoff)
- [Integrations overview](https://docs.devin.ai/integrations/overview)
- [Automations](https://docs.devin.ai/product-guides/automations)
- [API overview](https://docs.devin.ai/api-reference/overview)
- [API v3 Teams quickstart](https://docs.devin.ai/api-reference/getting-started/teams-quickstart)
- [API common flows](https://docs.devin.ai/api-reference/common-flows)

### Security และ billing

- [Security at Cognition](https://docs.devin.ai/admin/security)
- [Secrets & Site Cookies](https://docs.devin.ai/product-guides/secrets)
- [Cloud Authentication with OIDC](https://docs.devin.ai/product-guides/oidc)
- [AI Guardrails](https://docs.devin.ai/enterprise/features/ai-guardrails)
- [Self-serve plans](https://docs.devin.ai/admin/billing/self-serve)
- [Usage](https://docs.devin.ai/admin/billing/usage)
- [Devin pricing](https://devin.ai/pricing)
- [Recent Updates](https://docs.devin.ai/release-notes/overview)

### วิธีดูแลคู่มือนี้เมื่อ Devin เปลี่ยน

1. ตรวจ release notes และ `https://docs.devin.ai/llms.txt`
2. ทบทวนชื่อผลิตภัณฑ์, CLI commands, modes, model aliases และ handoff behavior
3. อัปเดต API version, authentication, status values และ endpoint examples
4. ตรวจ pricing, quota, ACU/on-demand-credit semantics และ automation limits
5. รันตัวอย่าง CLI/API กับเวอร์ชันปัจจุบันใน environment ทดสอบ
6. ตรวจ Knowledge/Skills/Playbooks/AGENTS.md precedence และ path ที่รองรับ
7. ระบุวันที่อัปเดตทุกครั้ง และไม่อัปเดตด้วย search-and-replace อย่างเดียว

---

คู่มือนี้เป็นแนวทางเริ่มต้น ไม่ใช่การรับประกันผลลัพธ์ของ agent งานจริงยังต้องมี test, CI, security controls, audit trail, human review และผู้รับผิดชอบที่ตัดสินใจจากบริบทของระบบนั้นเสมอ
