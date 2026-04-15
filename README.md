# Foodzy — Frontend

Grocery e-commerce frontend built with React + Vite + TailwindCSS v4.

## 🚀 Запуск

```bash
npm install
npm run dev
```

## 🔑 Переменные окружения

Создай `.env` файл в корне:

```env
VITE_SUPABASE_URL=https://ecizqymjwstzuxaptwbm.supabase.co
VITE_SUPABASE_KEY=sb_publishable_Uh6QePyoQ22pp5b55iyPFQ_Dd8YIs1i
```

## 📦 Стек

- **React 18** + **TypeScript**
- **Vite** — сборщик
- **TailwindCSS v4** — стили (через `@tailwindcss/vite`)
- **React Router v6.4+** — `createBrowserRouter`, `RouterProvider`, `Outlet`
- **TanStack Query (React Query)** — серверные запросы + кэш
- **Zustand** — состояние (корзина, вишлист)
- **Axios** — HTTP клиент для Supabase REST API

## 📁 Структура

```
src/
├── api/          # axios + Supabase запросы
├── components/   # переиспользуемые компоненты
│   ├── layout/   # Header, Footer, Layout
│   ├── ui/       # Badge, Rating, Spinner, Pagination, PageBanner
│   ├── product/  # ProductCard, ProductGrid, ProductFilters
│   └── cart/     # CartItem
├── hooks/        # React Query хуки
├── pages/        # 8 страниц
├── router/       # createBrowserRouter
├── store/        # Zustand: cartStore, uiStore
├── types/        # TypeScript типы
└── utils/        # URL searchParams хелперы
```

## 🗄️ Supabase таблицы

Нужны таблицы:
- `products` — товары
- `categories` — категории
- `blog_posts` — посты блога
- `faq_items` — FAQ вопросы

## 📄 Страницы

| URL | Компонент |
|-----|-----------|
| `/` | HomePage |
| `/shop` | ShopPage |
| `/products/:slug` | ProductDetailPage |
| `/cart` | CartPage |
| `/checkout` | CheckoutPage |
| `/blog` | BlogPage |
| `/blog/:slug` | BlogDetailPage |
| `/faq` | FaqPage |
