# Veraton Auto — сайт автосервиса

Production-ready сайт на **Next.js 14 (App Router) + TypeScript + Tailwind CSS**
для автосервиса **VERATON AUTO** (Актау, Казахстан).

## 1. Установка

Требуется Node.js 18+.

```bash
npm install
```

## 2. Локальный запуск

```bash
npm run dev
```

Сайт откроется на http://localhost:3000

## 3. Сборка production-версии

```bash
npm run build
npm run start
```

Проект уже проверен командой `npm run build` — сборка проходит без ошибок
TypeScript и без битых импортов.

## 4. Деплой на Vercel

1. Загрузите проект в свой репозиторий на GitHub.
2. Зайдите на https://vercel.com → **New Project** → выберите репозиторий.
3. Vercel автоматически определит Next.js — просто нажмите **Deploy**.
4. Дополнительные переменные окружения на старте не требуются.

## 5. Где менять данные компании

Все данные — телефоны, адрес, Instagram, ссылка на 2ГИС, услуги, тексты
блока "Почему Veraton Auto" и вопросы FAQ — находятся в одном файле:

```
src/data/company.ts
```

Меняйте значения там — они автоматически применятся на всём сайте
(header, hero, footer, контакты, JSON-LD-разметка и т.д.).

## 6. Где менять изображения

Все изображения вынесены в:

```
public/images/hero/       — фон hero-секции и OG-обложка
public/images/gallery/    — фотографии секции "Галерея"
```

Сейчас там лежат SVG-заглушки в фирменном стиле (это не стоковые фото —
чтобы не показывать несуществующие фотографии сервиса). Замените файлы
на реальные фотографии автосервиса с **такими же именами** (или обновите
пути в `src/data/company.ts` → `galleryCategories`, и в
`src/components/sections/Hero.tsx` для фона).

Рекомендуемые форматы: `.webp` или `.jpg`, оптимизированные под web
(не более 300–500 КБ на изображение).

## 7. Где подключить форму записи

Форма (`src/components/sections/BookingForm.tsx`) сейчас работает только
на фронтенде: после отправки показывает сообщение об успехе, но никуда
не отправляет данные. В коде отмечено место для интеграции:

```
// TODO: connect form to WhatsApp / Telegram / backend
```

Варианты подключения:
- Next.js API Route + отправка на email/CRM;
- формирование ссылки `https://wa.me/77773777740?text=...` с данными заявки;
- Telegram Bot API.

## 8. Отзывы

В секции "Отзывы и рейтинг" (`src/components/sections/Rating.tsx`) сейчас
показаны 3 карточки-заглушки с пунктирной рамкой и подписью
"Заглушка — требует замены". Реальные отзывы в коде не выдуманы намеренно —
замените их текстом настоящих отзывов клиентов, когда они будут собраны.

## 9. Где добавить подтверждение Google Search Console

В файле `src/app/layout.tsx` есть закомментированная строка:

```ts
// TODO: add Google Search Console verification
// verification: { google: "" },
```

Раскомментируйте и вставьте код подтверждения, полученный в Google Search
Console.

## 10. Где менять SEO

- Title и description: `src/data/company.ts` → `company.seo`
- Open Graph, canonical, JSON-LD (LocalBusiness/AutoRepair): `src/app/layout.tsx`
- `robots.txt` и `sitemap.xml`: папка `public/`
- Не забудьте заменить домен-заглушку `https://veraton-auto.vercel.app`
  на реальный домен после деплоя (используется в `layout.tsx`,
  `robots.txt`, `sitemap.xml`).

## 11. Структура проекта

```
src/
  app/
    layout.tsx        — метаданные, шрифты, JSON-LD
    page.tsx           — сборка всех секций главной страницы
    globals.css         — Tailwind + фирменные утилиты
  components/
    sections/           — Header, Hero, Services, WhyUs, Rating, Gallery,
                          Faq, BookingForm, Contacts, Footer и т.д.
    ui/                 — переиспользуемые элементы (Reveal, ServiceIcon)
  data/
    company.ts          — ЕДИНЫЙ источник данных о компании
  hooks/
    useReveal.ts         — анимация появления при скролле
public/
  images/                — все изображения сайта
  robots.txt, sitemap.xml, favicon.svg
```

## 12. Технологии

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- lucide-react (иконки)

## 13. Что уже готово

- Полностью адаптивная вёрстка (320px — 1920px)
- Sticky header с мобильным меню
- Fixed нижняя панель "Позвонить / WhatsApp" на мобильных
- Плавающая кнопка WhatsApp на десктопе
- Модальные окна с полным списком работ по каждой услуге
- Аккордеон FAQ
- Форма записи (frontend-логика)
- SEO: metadata, Open Graph, canonical, JSON-LD, robots.txt, sitemap.xml
- Доступность: aria-label, keyboard navigation, focus states,
  поддержка `prefers-reduced-motion`

## 14. Честность данных

По требованию заказчика сайт **не содержит** выдуманных цен, скидок,
акций, гарантий, количества сотрудников/постов, брендов авто или
несуществующих отзывов/сертификатов. Используются только подтверждённые
данные о компании.
