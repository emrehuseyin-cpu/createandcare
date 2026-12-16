# Remaining Placeholders to Complete (`TODO.md`)

All placeholders across the website use square brackets `[LIKE THIS]` so you can find them immediately with a search. Replace each item below as the partnership confirms the final details:

## 1. Mandatory EU & Project Details (`src/components/Footer.astro`)
- [x] `[OFFICIAL EU EMBLEM]` — Installed official `EN_Co-fundedbytheEU_RGB_POS.png` in `public/eu/` and embedded it in `src/components/Footer.astro` with protective clear-space margin and mandatory Erasmus+ disclaimer.
- [x] `[PROJECT NUMBER]` — Updated to `2026-1-DE02-KA210-ADU-000450288` in `src/components/Footer.astro`.
- [x] `[LOGO]` (×3) — Added the three partner logos (`Integrational e.V.`, `Associação Ramifica`, `Modern Gelişim Derneği`) via Astro `<Image />` in `src/components/Footer.astro`, `src/pages/about/index.astro`, and `src/pages/contact/index.astro`.
- [x] `[INSTAGRAM]` — Linked official Instagram account (`https://www.instagram.com/createandcareeu/`) in `src/components/Footer.astro`, `src/pages/index.astro`, `src/pages/contact/index.astro`, and announced in `src/content/news/follow-us-on-instagram.md`.
- [x] `[FACEBOOK]` — Removed from `src/components/Footer.astro` (using Instagram `@createandcareeu` and EPALE).

## 2. Hero & Workshop Postcards (`src/pages/index.astro`, `src/components/Arches.astro`)
- [x] `[PHOTO SLOT]` in `src/components/Arches.astro` — Installed permanent custom Pastel Retro community-art illustration (`src/assets/hero-community-art.jpg`) inside the hero arch window.
- [ ] `[VENUE]` (×3) — Add the local workshop venues for Bonn (18 May 2027), Madeira/Funchal (19 May 2027), and Eskişehir (20 May 2027) in `src/pages/index.astro` and `src/content/events/local-workshops-may-2027.md`.
- [ ] `[LANGUAGES]` (×3) — Add the workshop facilitation languages for Bonn, Madeira, and Eskişehir in `src/pages/index.astro` and `src/content/events/local-workshops-may-2027.md`.
- [x] `[CITY EMAIL]` (×3) — Updated registration and enquiry email addresses for Bonn (`integrationalev@gmail.com`), Madeira (`associacaoramifica@gmail.com`), and Eskişehir (`projects@moderngelisim.org.tr`) in `src/pages/index.astro` and `src/pages/contact/index.astro`.

## 3. Non-Clinical Notice (`src/pages/index.astro`, `src/pages/contact/index.astro`)
- [x] Removed `[LOCAL SUPPORT SERVICE AND NUMBER ...]` placeholders from `src/pages/index.astro` and `src/pages/contact/index.astro` (kept the non-clinical learning project notice).

## 4. Partner Contacts & Descriptions (`src/pages/about/index.astro`, `src/pages/contact/index.astro`)
- [ ] `[PARTNER DESCRIPTION / WEBSITE — INTEGRATIONAL e.V.]` (`src/pages/about/index.astro`)
- [ ] `[PARTNER DESCRIPTION / WEBSITE — ASSOCIAÇÃO RAMIFICA]` (`src/pages/about/index.astro`)
- [ ] `[PARTNER DESCRIPTION / WEBSITE — MODERN GELİŞİM DERNEĞİ]` (`src/pages/about/index.astro`)
- [x] `[CONTACT NAME — BONN]`, `[POSTAL ADDRESS — INTEGRATIONAL e.V.]`, `[PHONE — BONN]` (`src/pages/contact/index.astro` & `src/pages/imprint/index.astro`)
- [x] `[CONTACT NAME — MADEIRA]`, `[POSTAL ADDRESS — ASSOCIAÇÃO RAMIFICA]`, `[PHONE — MADEIRA]` (`src/pages/contact/index.astro` & `src/pages/imprint/index.astro`)
- [x] `[CONTACT NAME — ESKİŞEHİR]`, `[POSTAL ADDRESS — MODERN GELİŞİM DERNEĞİ]`, `[PHONE — ESKİŞEHİR]` (`src/pages/contact/index.astro` & `src/pages/imprint/index.astro`)

## 5. Seed News & Events Content (`src/content/`)
- [x] `[TO BE WRITTEN BY PARTNERS]` in `src/content/news/kick-off-three-partners-one-plan.md` (updated with Bonn Kick-Off summary and 4 consented photos)
- [ ] `[TO BE WRITTEN BY PARTNERS]` in `src/content/news/training-week-in-madeira.md`
- [ ] `[TO BE WRITTEN BY PARTNERS]` in `src/content/events/training-course-madeira-february-2027.md`
- [ ] `[TO BE WRITTEN BY PARTNERS]` in `src/content/events/local-workshops-may-2027.md`

## 6. Artsteps 3D VR Exhibition (`src/pages/gallery/index.astro`)
- [ ] `[ARTSTEPS_EXHIBITION_ID]` — Replace with the live Artsteps exhibition ID when the VR gallery opens in October 2027.

## 7. Legal Pages (`src/pages/imprint/`, `src/pages/privacy/`, `src/pages/accessibility/`, `src/pages/consent/`)
- [x] `src/pages/imprint/index.astro` — Removed unconfirmed board/register/editorial placeholders so Imprint shows clean verified details (can add Vereinsregister VR number later once supplied).
- [x] `src/pages/privacy/index.astro` — Completed full GDPR/DSGVO Privacy Policy (controller details, no-cookies/self-hosted fonts/Artsteps two-click external content notice, HostGator server logs & EEA transfer notice, participant/workshop registration privacy notice, GDPR Articles 15–21/7(3)/77 rights, and LDI NRW supervisory authority).
- [x] `src/pages/accessibility/index.astro` — Added Integrational e.V. feedback contact details.
- [x] `src/pages/consent/index.astro` — Added consent withdrawal contact details and GDPR/KunstUrhG legal basis.
- [ ] `[TECHNICAL CONTACT EMAIL — INTEGRATIONAL e.V.]` in `EDITING.md`.
