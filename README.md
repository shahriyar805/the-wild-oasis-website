# پلتفرم رزرو اقامتگاه بوم‌گردی (The Wild Oasis Website)

یک اپلیکیشن Full-stack برای مدیریت و رزرو اقامتگاه‌های بوم‌گردی، توسعه داده شده با Next.js 16.

## ✨ ویژگی‌های پیاده‌سازی شده

### بخش کاربری (مهمان)

- مشاهده لیست کابین‌ها با جزئیات کامل و گالری تصاویر
- فیلتر کابین‌ها بر اساس ظرفیت
- رزرو اقامتگاه با انتخاب بازه زمانی
- مشاهده و ویرایش رزروهای قبلی در پنل کاربری
- ورود به حساب کاربری از طریق Gmail

### بخش مدیریت (Admin)

- مدیریت کامل کابین‌ها (ایجاد، ویرایش، حذف)
- مدیریت رزروها (مشاهده، تغییر وضعیت، حذف)
- مشاهده آمار کلی (تعداد کابین‌ها، رزروها، کاربران)
- تنظیمات عمومی اقامتگاه (قیمت پایه، تخفیف)

### ویژگی‌های فنی

- **Next.js App Router** با Server Components و Server Actions
- **احراز هویت** با Auth.js (NextAuth v5) و ورود با Gmail
- **محافظت از مسیرها** با Middleware بر اساس نقش کاربر
- **عملیات CRUD** کامل روی Supabase (PostgreSQL)
- **مدیریت state فرم‌ها** با useActionState (React 19)
- **اعلان‌های لحظه‌ای** با React Hot Toast
- **TypeScript** سراسری برای type safety
- **استایل‌دهی** با TailwindCSS v4

## 🛠️ تکنولوژی‌ها

| دسته           | تکنولوژی                |
| -------------- | ----------------------- |
| Framework      | Next.js 16 (App Router) |
| Language       | TypeScript              |
| Database       | Supabase (PostgreSQL)   |
| Authentication | Auth.js (NextAuth v5)   |
| Styling        | TailwindCSS v4          |
| Notifications  | React Hot Toast         |
| Date Handling  | date-fns                |

# The Wild Oasis Website — Hotel Booking & Management Platform

A full-stack application for managing and booking boutique hotel cabins, built with Next.js 16.

## ✨ Features

### Guest Features

- Browse cabins with details and image galleries
- Filter cabins by guest capacity
- Book cabins with date range selection
- View and manage personal reservations
- Sign in with Google (OAuth)

### Admin Features

- Full CRUD for cabin management
- Reservation management (view, update status, delete)
- Dashboard with key metrics
- General settings configuration

### Technical Highlights

- Next.js App Router with Server Components & Server Actions
- Authentication via Auth.js (NextAuth v5)
- Route protection with Middleware
- Supabase (PostgreSQL) integration
- Form state management with `useActionState` (React 19)
- Real-time toast notifications
- Full TypeScript coverage
- TailwindCSS v4 styling

## 🛠️ Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Database:** Supabase
- **Auth:** Auth.js
- **Styling:** TailwindCSS
- **Notifications:** React Hot Toast

## 📝 Personal Modifications

- Implemented TypeScript and added an interfaces directory (`/src/interfaces`) for data types and type evaluation during runtime
- Used TailwindCSS v4 and moved all styles and colors into a globals.css file (in `/src/styles` directory)
- Added `useActionState` React hook
- Used `<picture>` tag for image optimization
- Added React Hot Toast for user feedback

Clone repository:

```bash
git clone https://github.com/shahriyar805/the-wild-oasis-website.git
```

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
