# Farzandim — dizayn tizimi

Ota-onalar ilovasining yagona dizayn qoidalari. **Har bir yangi ekran shu
fayldan boshlanadi.** Uslub Milliy CRM bilan bir xil: pastel kartalar, oq
yuzalar, yumshoq soya, 3D rasmlar, **juda kam yozuv**.

Ikki rejim bor: kunduzgi va tungi. Boshida telefon sozlamasiga ergashadi,
menyu yoki Profildagi tugma bilan almashtiriladi.

---

## 1. Ranglar

Hamma rang `src/index.css` dagi o'zgaruvchilarda (`:root` — kunduzgi, `.dark` —
tungi), Tailwind'da nomi bilan ishlatiladi. **Komponentda hex ham, `dark:` ham
yozilmaydi** — token o'zi almashadi.

| Token | Qayerda |
|---|---|
| `brand`, `brand-soft` | tugma, faol tab, havola; uning och foni |
| `plate` | to'q plastinka + oq yozuv: tanlangan davr, o'zgarish belgisi |
| `bg`, `surface`, `surface-sunken` | ekran foni, karta, karta ichidagi chuqurcha |
| `line` | ro'yxat ajratgichi |
| `ink`, `ink-soft`, `ink-faint` | matn: asosiy, ikkilamchi, izoh |
| `tint-mint/rose/peach/butter/sky/lilac` | pastel karta fonlari |

**Holat ranglari** — bezak uchun ishlatilmaydi:

| Token | Ma'nosi |
|---|---|
| `teal` + `tint-mint` | yaxshi: keldi, to'landi, bajardi |
| `rose` + `tint-rose` | yomon: kelmadi, bajarmagan |
| `amber` + `tint-butter` | e'tibor: kechikdi, muddat, yulduzcha |
| `tint-peach` | qarz |

---

## 2. Shrift

- **Outfit** (`font-display`, 600) — sarlavha, ism, katta raqam.
- **Inter** — qolgan hammasi.

| Qayerda | O'lcham |
|---|---|
| Sahifa sarlavhasi | 28px |
| Kartadagi katta raqam | 28–34px |
| Karta sarlavhasi | 17–18px |
| Matn, qator | 15–16px |
| Izoh, sana | 13–14px |
| Eng kichigi (belgi) | 12px |

KATTA HARFLI yorliq ishlatilmaydi. Inter'dagi raqamlarga `tnum`.

---

## 3. Shakl va oraliq

- Karta `rounded-card` (22px), tugma `rounded-btn` (14px), hero 26px.
- Kartada chegara yo'q — `shadow-card`. Pastel kartada soya ham yo'q.
- Sahifa yoni 16px, kartalar orasi 12px, karta ichi 16px.
- Bosiladigan narsa kamida 40px.
- Pastda `pb-[116px]` — suzuvchi menyu kontentni yopmasin.

---

## 4. Sahifa qolipi

```jsx
<PageShell>
  <PageTitle title="Davomat" />
  <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
    <Card>…</Card>
  </div>
</PageShell>
```

Ro'yxat qatori — `Row`: rangli ikonka, 1–2 qisqa yozuv, o'ngda qiymat. Holat —
`Pill`. Tasdiq va qo'shimcha ma'lumot — `Sheet` (pastdan chiqadi).

---

## 5. Yozuv

- Sarlavha 1–2 so'z. Tushuntirish gaplari, salomlashuv va legenda yo'q.
- Raqam o'zi gapiradi: `4/4`, `83%`, `400.000`.
- Sana: `Bugun`, `Kecha`, `15-dekabr` — `formatDay`; soat — `formatClock`.
- Ma'lumot yo'q bo'lsa `—`.
- Bo'sh holat aybdor qilmaydi: "Hali vazifa yo'q". Xato: "Yuklanmadi" +
  «Qayta urinish».
- Serverdan kelgan texnik so'z (`present`) ekranga chiqmaydi.

---

## 6. Rasmlar

`src/assets/3d/` — premium 3D: ko'k, oq, oltin. Multfilm uslubi **yo'q**. Bitta
kartada bitta rasm. Faqat litsenziyasi erkin rasmlar.

---

## 7. Logotip va qish

Belgi — Milliy CRM olti burchagi, ichida oltin yurak (`Logo`).

Dekabr–fevral (`utils/season.js`) o'zi almashadi:

- logotip, favicon — qorli (`*-winter`);
- kirish ekrani — qor fotosi; boshqa oylarda och ko'k fon + logotip;
- bosh sahifa kartasi va kirishda sekin qor (`Snow`).

Android belgisi va ochilish ekrani ilova ichiga qadoqlanadi, ya'ni **o'zi
almashmaydi** — har mavsumga yangi reliz kerak. Manba: `assets/icon-*.png`,
`assets/splash*.png`; keyin `npx capacitor-assets generate --android`
(`AndroidManifest.xml` dagi o'zgarishni qaytaring).

---

## 8. Harakat

Kam va sekin: ranglar, varaq va menyuning chiqishi, qor. `prefers-reduced-motion`
yoqilgan bo'lsa — hech qaysisi yo'q.

---

## 9. Fayllar

```
src/
  components/
    ui/      — Card, Row, Pill, Ring, Sheet, Button, Avatar, Logo, Snow …
    layout/  — TopBar, TabBar, Drawer, PageShell
    home/ · grades/ · attendance/ · chat/ — shu sahifaning bloklari
  hooks/     — use*Data: so'rov va hisob-kitob
  pages/     — faqat joylashtiradi
```
