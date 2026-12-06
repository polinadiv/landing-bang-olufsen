# Лабораторна робота №10
## Адаптивний лендінг Bang & Olufsen

**Студент:** Гавриш Поліна  
**Група:** 244Б  
**Варіант:** 4

---

## Про проєкт

Адаптивна посадкова сторінка бренду Bang & Olufsen, виконана за макетом з Figma.  
Використано методології **BEM** та **SMACSS**, препроцесор SCSS, шаблонізатор Pug і збирач Vite.

**Макет:** [Figma](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version)  
**Демо:** [GitHub Pages](https://polinadiv.github.io/landing-bang-olufsen/)

## Команди запуску

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run images
```

## Декомпозиція на BEM-блоки

- header — шапка сайту;
- nav — навігаційне меню;
- hero — головний екран;
- recommended — секція рекомендованих товарів;
- product-card — картка продукту;
- categories — секція категорій;
- category-card — картка категорії;
- about — блок про бренд;
- contacts — контактна форма та інформація;
- button — кнопки;
- field — поля вводу.

## Архітектура стилів (SMACSS)

Стилі організовані за принципами SMACSS:

- `abstracts/` — змінні, міксіни та допоміжні функції;
- `base/` — базові стилі та скидання стандартних стилів;
- `layout/` — стилі структурних елементів сторінки;
- `modules/` — стилі окремих компонентів;
- `state/` — стилі станів елементів;
- `theme/` — стилі оформлення.

## Параметри сітки

- 320px — бокові відступи 20px;
- 744px — бокові відступи 72px;
- 1260px — бокові відступи 120px.

Сітка реалізована через клас `.l-container` з адаптивними `padding-inline`.

## Перевірки якості

### PerfectPixel

![PerfectPixel](public/screenshots/perfectpixel.jpg)

### W3C Validator

![W3C Validator](public/screenshots/w3c-validator.jpg)

Під час перевірки було виявлено помилку, яку згодом виправлено в окремому коміті.

### PageSpeed Insights — Mobile

![PageSpeed Mobile](public/screenshots/pagespeed-mobile.jpg)

### PageSpeed Insights — Desktop

![PageSpeed Desktop](public/screenshots/pagespeed-desktop.jpg)

