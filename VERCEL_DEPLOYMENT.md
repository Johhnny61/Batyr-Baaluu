# Деплой на Vercel - Исправлено! ✅

## 📋 Что было исправлено

Проблема: `Cannot find module '/var/task/server/routes'`

**Решение:**
1. ✅ Изменена структура `server/index.ts` - теперь экспортирует `createApp()` для Vercel
2. ✅ Создан правильный serverless entry point `api/index.ts`  
3. ✅ Настроен `vercel.json` с `includeFiles` для включения всех необходимых файлов
4. ✅ **Исправлены все ESM импорты** - добавлено расширение `.js` во все относительные импорты
   - `from "./routes"` → `from "./routes.js"`
   - `from "./storage"` → `from "./storage.js"`
   - И все остальные в папке `server/`
5. ✅ **Заменены TypeScript path aliases на относительные пути** в server файлах
   - `from "@shared/schema"` → `from "../shared/schema.js"`
   - Vercel не поддерживает path aliases в serverless окружении
6. ✅ **Изолировали Vite-зависимости от production кода**
   - Вынесены `log()` и `serveStatic()` из `vite.ts` в отдельные файлы
   - `setupVite()` импортируется динамически только в dev окружении
   - В production vite.config.ts не загружается
7. ✅ **Исправлена работа сессий на Vercel**
   - Добавлено `app.set("trust proxy", 1)` для работы за reverse proxy
   - Это позволяет secure cookies работать на HTTPS через Vercel
8. ✅ Express sessions работают с PostgreSQL в serverless окружении

## 📁 Важная информация о структуре файлов

### Архитектура деплоя на Vercel:

1. **Frontend (статические файлы)**
   - Собирается через `@vercel/static-build` → `dist/public`
   - Обслуживается напрямую через Vercel CDN (НЕ через Express)
   - Маршруты:
     - Статические файлы (js, css, картинки) → `/$1` (прямой доступ)
     - Все остальное → `/index.html` (fallback для client-side routing)

2. **Backend (API serverless функция)**
   - Serverless функция в `/api/index.ts`
   - Импортирует `createApp()` из `server/index.ts`
   - Маршрут: `/api/(.*) → /api/index.ts`
   - НЕ служит статические файлы (это делает Vercel CDN)

3. **Локальная разработка**
   - `npm run dev` - запускает Vite dev server с HMR
   - Frontend и backend на одном порту (5000)
   - `server/vite.ts` обслуживает frontend в dev режиме

## 🚀 Шаги для деплоя

### 1. Подготовка базы данных

Ваша база данных **Neon PostgreSQL** уже настроена. Скопируйте `DATABASE_URL` из текущих environment variables.

### 2. Деплой на Vercel

#### Вариант А: Через GitHub (рекомендуется)

1. **Загрузите код на GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Ready for Vercel deployment"
   git remote add origin https://github.com/ваш-username/ваш-репо.git
   git push -u origin main
   ```

2. **Импортируйте проект в Vercel:**
   - Зайдите на [vercel.com/new](https://vercel.com/new)
   - Нажмите "Import Project"
   - Выберите ваш GitHub репозиторий
   - Framework: **Other** (мы используем custom конфигурацию)

#### Вариант Б: Через Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

### 3. Настройка Environment Variables в Vercel

В настройках проекта Vercel добавьте следующие переменные:

```bash
# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# Session
SESSION_SECRET=ваш-секретный-ключ-минимум-32-символа

# Object Storage (если используете)
DEFAULT_OBJECT_STORAGE_BUCKET_ID=ваш-bucket-id
PUBLIC_OBJECT_SEARCH_PATHS=путь-к-публичным-файлам
PRIVATE_OBJECT_DIR=путь-к-приватным-файлам
```

**Важно:** Скопируйте значения из текущих environment variables на Replit!

### 4. Финальная настройка

После первого деплоя:
- Проверьте логи в Vercel Dashboard
- Откройте ваш сайт (`your-app.vercel.app`)
- Протестируйте вход в админ-панель

## ⚠️ Важные замечания

### Сессии в Serverless
- ✅ Используем `connect-pg-simple` для хранения сессий в PostgreSQL
- ✅ Сессии сохраняются между serverless вызовами
- ✅ Cookies настроены для HTTPS (обязательно на Vercel)

### Database Connection
- Neon PostgreSQL совместим с Vercel
- WebSocket поддержка работает
- Connection pooling уже настроен

### Object Storage
Если используете Replit Object Storage:
1. Файлы доступны только из Replit окружения
2. Для production используйте:
   - **Vercel Blob Storage**
   - **AWS S3**
   - **Cloudinary**
   - **Google Cloud Storage**

## 🐛 Troubleshooting

### "Module not found" ошибка
- Убедитесь что все зависимости в `dependencies` (не `devDependencies`)
- Перезапустите деплой

### "Session not persisting"
- Проверьте `DATABASE_URL` в environment variables
- Убедитесь что `SESSION_SECRET` установлен
- Проверьте что cookies работают (HTTPS обязателен)

### "API routes not working"
- Все API routes должны быть в `/api/*`
- Проверьте логи в Vercel Dashboard
- Убедитесь что `api/index.ts` скомпилирован

### "Cannot find module" для локальных файлов
- В ESM модулях TypeScript требуется расширение `.js` в импортах
- Измените `from "./file"` на `from "./file.js"`
- Это обязательно для Vercel serverless функций

### "Cannot find package '@shared/schema'" или другие path aliases
- Vercel не поддерживает TypeScript path aliases в serverless функциях
- Замените алиасы на относительные пути:
  - `from "@shared/schema"` → `from "../shared/schema.js"`
  - `from "@/lib/utils"` → `from "../../lib/utils.js"`

## 📝 Файлы конфигурации

### `vercel.json`
```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/index.ts",
      "use": "@vercel/node",
      "config": {
        "includeFiles": ["server/**", "shared/**"]
      }
    },
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist/public"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/api/index.ts"
    }
  ]
}
```

**Важно:** Параметр `includeFiles` гарантирует, что все файлы из `server/` и `shared/` будут включены в serverless функцию.

### `api/index.ts`
Serverless entry point который:
1. Импортирует `createApp()` из `server/index.ts`
2. Инициализирует Express app один раз
3. Переиспользует инстанс между вызовами (для производительности)

### `server/index.ts`
Теперь экспортирует:
- `createApp()` - для Vercel serverless
- Локально запускает сервер если `!process.env.VERCEL`

## 🔗 Полезные ссылки

- [Vercel Express Docs](https://vercel.com/docs/frameworks/backend/express)
- [Neon + Vercel Guide](https://neon.tech/docs/guides/vercel)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

---

**Готово!** После настройки ваш сайт будет доступен на `https://your-app.vercel.app` 🎉
