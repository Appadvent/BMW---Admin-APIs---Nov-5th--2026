# Bilingual Blog / Article System (English & Polish)

This document explains how bilingual (**English** and **Polish**) articles work across the **Backend**, **Admin Panel**, and **Frontend**.

---

## 1. Database & Backend (`Backend/`)

### Prisma Schema ([schema.prisma](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Backend/prisma/schema.prisma))
The `Blog` model includes separate fields for English and Polish content:
- `title` (`String`) — English article title
- `titlePl` (`String?`) — Polish article title
- `description` (`String`) — English article rich-text HTML content
- `descriptionPl` (`String?`) — Polish article rich-text HTML content

### Validation, DAO & Controller
- **[blogValidations.ts](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Backend/src/validations/blogValidations.ts)**: `createBlog` and `updateBlog` Joi schemas accept `titlePl` and `descriptionPl`.
- **[blog.dao.ts](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Backend/src/dao/blog.dao.ts)**: `createBlog` and `updateBlog` sanitize both `description` and `descriptionPl` HTML via `sanitize-html` and persist `titlePl` and `descriptionPl` in PostgreSQL.
- **[blogController.ts](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Backend/src/controller/blogController.ts)**: `createBlog` and `updateBlog` extract `titlePl` and `descriptionPl` from `req.body` and pass them to `BlogDao`.

---

## 2. Admin Panel (`Admin/`)

### Article Form ([BlogForm.tsx](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Admin/src/components/Blog/BlogForm.tsx))
When creating or editing an article at `/dashboard/blogForm`:
- **Article Title (English) \*** (`title`) — required
- **Article Title (Polish) \*** (`titlePl`) — required
- **Article Content & Story (English) \*** (`description`) — required rich-text editor
- **Article Content & Story (Polish) \*** (`descriptionPl`) — required rich-text editor

Both languages are validated before submission and sent together in the `POST` / `PUT` payload. When editing an existing article, both English and Polish fields are pre-filled.

---

## 3. Frontend (`Frontend/`)

### Language Switching ([LanguageContext.tsx](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Frontend/src/utils/LanguageContext.tsx))
- The navbar language dropdown (`EN` / `PL`) updates `language` in `LanguageContext` and persists it in `localStorage` (`app_language`).
- In **[HomePage.tsx](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Frontend/src/components/HomePage.tsx)** (Automotive Guides section) and **[NewsMediaPage.tsx](file:///d:/New%20folder/BMW---Admin-APIs---Nov-5th--2026/Frontend/src/components/NewsMediaPage.tsx)** (All Blogs page):
  - When `language === "pl"`, the UI renders `blog.titlePl || blog.title` and `blog.descriptionPl || blog.description`.
  - When `language === "en"`, it renders `blog.title` and `blog.description`.
  - If a Polish translation is missing on any record, it gracefully falls back to the English text.
