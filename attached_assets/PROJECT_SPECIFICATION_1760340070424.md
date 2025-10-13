# Техническое задание: Сайт швейной фабрики Amanda Brand с админ-панелью

## 📋 Общее описание

Полнофункциональный веб-сайт для швейной фабрики с двуязычным интерфейсом (русский/английский) и админ-панелью для управления контентом. Проект включает публичный сайт для клиентов и защищенную админ-панель для управления всем контентом, включая коллекции, настройки секций, фоны и Telegram-уведомления.

**Особенность:** Полная совместимость с Vercel - все импорты, пути и конфигурации настроены для успешного деплоя на Vercel без ошибок.

---

## 🏗️ Архитектура приложения

### Tech Stack

**Frontend:**
- React 18+ с TypeScript
- Vite (dev server + build tool)
- Wouter (routing)
- TanStack Query v5 (server state management)
- shadcn/ui компоненты (Radix UI)
- Tailwind CSS v4
- React Hook Form + Zod (формы и валидация)

**Backend:**
- Express.js с TypeScript
- Node.js ES Modules (ESM)
- PostgreSQL (Neon Serverless)
- Drizzle ORM
- Session-based authentication (express-session)
- bcrypt (хеширование паролей)

**Deployment:**
- Vercel (production)
- Replit (development)
- Полная совместимость с Vercel через динамические импорты и гибкие пути

---

## 📁 Структура проекта

```
project/
├── api/                          # Backend (Express сервер)
│   ├── index.ts                 # Точка входа сервера
│   ├── routes.ts                # API endpoints
│   ├── storage.ts               # Слой данных (DatabaseStorage)
│   ├── db.ts                    # Подключение к БД
│   ├── vite.ts                  # Vite dev server setup (динамические импорты!)
│   └── init-admin.ts            # Автоинициализация админа
├── client/
│   ├── src/
│   │   ├── App.tsx             # Роутинг приложения
│   │   ├── main.tsx            # Точка входа frontend
│   │   ├── index.css           # Глобальные стили + CSS переменные
│   │   ├── pages/
│   │   │   ├── home.tsx        # Главная страница (публичный сайт)
│   │   │   ├── admin.tsx       # Админ-панель
│   │   │   ├── login.tsx       # Страница входа
│   │   │   └── not-found.tsx   # 404
│   │   ├── components/
│   │   │   ├── ui/             # shadcn компоненты
│   │   │   ├── collection-modal.tsx
│   │   │   ├── language-provider.tsx
│   │   │   └── ...
│   │   └── lib/
│   │       ├── queryClient.ts  # TanStack Query setup
│   │       └── utils.ts
│   └── index.html
├── shared/
│   └── schema.ts               # Общие типы и схемы БД
├── dist/                        # Production build
│   ├── index.js                # Собранный сервер
│   └── public/                 # Собранный frontend
├── tailwind.config.ts          # Tailwind конфигурация
├── vite.config.ts              # Vite конфигурация
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies и scripts
└── vercel.json                 # Vercel конфигурация (создать!)
```

---

## 🗄️ База данных (PostgreSQL via Drizzle ORM)

### Схема таблиц

**1. collections** - Коллекции одежды
```typescript
{
  id: uuid (PK),
  nameRu: string,
  nameEn: string,
  descriptionRu: string,
  descriptionEn: string,
  images: string[] (массив URL),
  isActive: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**2. catalog_requests** - Запросы на каталог
```typescript
{
  id: uuid (PK),
  collectionId: uuid (FK -> collections),
  name: string,
  phone: string,
  email: string,
  createdAt: timestamp
}
```

**3. contact_requests** - Обращения через форму контактов
```typescript
{
  id: uuid (PK),
  name: string,
  phone: string,
  email: string,
  message: string,
  createdAt: timestamp
}
```

**4. site_content** - Динамический контент сайта
```typescript
{
  id: uuid (PK),
  key: string (unique), // например: "hero.title", "collections.description"
  contentRu: string,
  contentEn: string,
  fontFamily: string,
  textColor: string,
  backgroundType: 'none' | 'color' | 'image',
  backgroundColor: string,
  backgroundImage: string,
  backgroundOpacity: string,
  backgroundBlur: string,
  updatedAt: timestamp
}
```

**5. telegram_settings** - Настройки Telegram бота
```typescript
{
  id: uuid (PK),
  botToken: string,
  chatId: string,
  isEnabled: boolean,
  updatedAt: timestamp
}
```

**6. users** - Пользователи (админы)
```typescript
{
  id: uuid (PK),
  username: string (unique),
  password: string (bcrypt hash),
  role: 'admin',
  createdAt: timestamp
}
```

**7. session** - Сессии (express-session)
```typescript
{
  sid: string (PK),
  sess: json,
  expire: timestamp
}
```

---

## 🎨 Функционал публичного сайта (/)

### 1. Hero секция
- Большой заголовок и подзаголовок на двух языках
- Кнопка "Связаться с нами" (скролл к форме контактов)
- Настраиваемый фон (цвет/изображение) через админ-панель
- Опциональное фоновое изображение по умолчанию (отключается при настройке своего фона)

### 2. Секция "Наши коллекции"
- Отображение активных коллекций карточками
- По клику открывается модальное окно с:
  - Галереей изображений коллекции
  - Формой запроса каталога (имя, телефон, email)
- Настраиваемый заголовок, описание и фон

### 3. Секция "Почему мы?"
- Список преимуществ (хардкод или из БД)
- Настраиваемый заголовок и фон

### 4. Секция "Производство"
- Информация о производстве
- Настраиваемый заголовок, описание и фон

### 5. Секция "Контакты"
- Форма обратной связи (имя, телефон, email, сообщение)
- Отправка в БД и уведомление в Telegram (если настроено)

### 6. Footer
- Контактная информация
- Настраиваемый текст через админ-панель

### 7. Переключатель языка (RU/EN)
- Глобальный переключатель в хедере
- Использует React Context
- Сохраняется в localStorage

---

## 🔐 Админ-панель (/admin)

Доступ только для авторизованных пользователей. При первом запуске автоматически создается админ:
- **Username:** `admin`
- **Password:** `admin2025`

### Вкладки админ-панели:

#### 1. Collections (Коллекции)
- Просмотр всех коллекций
- Добавление новой коллекции:
  - Название (RU/EN)
  - Описание (RU/EN)
  - Загрузка изображений (массив URL)
  - Статус активности
- Редактирование коллекций
- Удаление коллекций

#### 2. Catalog Requests (Запросы на каталог)
- Таблица всех запросов с:
  - Именем клиента
  - Телефоном
  - Email
  - Названием коллекции
  - Датой запроса
- Фильтрация и сортировка

#### 3. Contact Requests (Обращения)
- Таблица всех обращений
- Отображение имени, контактов, сообщения, даты

#### 4. Site Content (Контент сайта)
**Редактирование всех текстов сайта:**
- Hero: заголовок, подзаголовок, описание
- Collections: заголовок, описание
- Why Us: заголовок, описание
- Production: заголовок, описание
- Contact: заголовок
- Footer: текст

**Настройка стилей для каждой секции:**
- Шрифт (Montserrat, Playfair Display, Inter, inherit)
- Цвет текста (color picker)
- Тип фона: без фона / цвет / изображение
- Цвет фона (если выбран цвет)
- URL изображения (если выбрано изображение)
- Прозрачность фона (0-100%)
- Размытие фона (0-10px)

#### 5. Telegram Settings (Telegram уведомления)
- Включение/отключение уведомлений
- Настройка Bot Token
- Настройка Chat ID
- Тестовая отправка сообщения

#### 6. Settings (Настройки)
- Смена пароля админа
- Выход из системы

---

## 🔌 API Endpoints

### Аутентификация
```
POST   /api/auth/login              # Вход (username, password)
POST   /api/auth/logout             # Выход
GET    /api/auth/me                 # Проверка сессии
POST   /api/auth/change-password    # Смена пароля (требует auth)
```

### Коллекции
```
GET    /api/collections             # Получить все активные (публично)
GET    /api/collections/all         # Получить все (требует auth)
POST   /api/collections             # Создать (требует auth)
PATCH  /api/collections/:id         # Обновить (требует auth)
DELETE /api/collections/:id         # Удалить (требует auth)
```

### Запросы
```
POST   /api/catalog-requests        # Создать запрос на каталог
GET    /api/catalog-requests        # Получить все (требует auth)

POST   /api/contact-requests        # Создать обращение
GET    /api/contact-requests        # Получить все (требует auth)
```

### Контент сайта
```
GET    /api/site-content            # Получить весь контент (публично)
PATCH  /api/site-content/:id        # Обновить (требует auth)
```

### Telegram
```
GET    /api/telegram-settings       # Получить настройки (требует auth)
POST   /api/telegram-settings       # Сохранить настройки (требует auth)
```

---

## 🎨 Дизайн и стили

### Цветовая схема (Tailwind CSS)
```css
:root {
  --background: 0 0% 100%;
  --foreground: 215 25% 15%;
  --primary: 215 100% 50%;
  --primary-foreground: 0 0% 100%;
  /* ... остальные CSS переменные */
}
```

### Шрифты
```css
font-sans: 'Inter', sans-serif
font-heading: 'Montserrat', sans-serif
font-serif: 'Playfair Display', serif
```

### Компоненты UI
Использовать shadcn/ui компоненты:
- Button, Input, Label, Textarea
- Dialog, Sheet, Tabs
- Select, Switch, Card
- Table, Toast
- Form (React Hook Form)

---

## ⚙️ Важные технические детали для Vercel

### 1. ES Module импорты (критично!)

**В папке `api/` использовать ТОЛЬКО относительные пути с `.js` расширениями:**

```typescript
// ❌ НЕ ДЕЛАТЬ ТАК:
import { users } from "@shared/schema";
import { storage } from "./storage";

// ✅ ПРАВИЛЬНО:
import { users } from "../shared/schema.js";
import { storage } from "./storage.js";
```

**Все импорты в `api/` должны иметь `.js` расширения!**

### 2. Динамические импорты для Vite (критично!)

В файле `api/vite.ts`:

```typescript
// ❌ НЕ ДЕЛАТЬ статические импорты на верхнем уровне:
// import { createServer } from "vite";
// import viteConfig from "../vite.config";

// ✅ ПРАВИЛЬНО - динамические импорты внутри функции:
export async function setupVite(app: Express, server: Server) {
  const { createServer: createViteServer, createLogger } = await import("vite");
  const viteConfigModule = await import("../vite.config.js");
  const viteConfig = viteConfigModule.default;
  // ...
}
```

### 3. Гибкие пути к статическим файлам (критично!)

В `api/vite.ts` функция `serveStatic()`:

```typescript
export function serveStatic(app: Express) {
  const possiblePaths = [
    path.resolve(import.meta.dirname, "..", "dist", "public"), // Vercel
    path.resolve(import.meta.dirname, "public"),               // Альтернатива
    path.resolve(process.cwd(), "dist", "public"),             // От корня
  ];

  let distPath: string | null = null;
  for (const possiblePath of possiblePaths) {
    if (fs.existsSync(possiblePath)) {
      distPath = possiblePath;
      break;
    }
  }

  if (!distPath) {
    throw new Error(`Could not find the build directory...`);
  }

  app.use(express.static(distPath));
  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath!, "index.html"));
  });
}
```

### 4. Tailwind конфигурация

Создать `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./client/index.html",
    "./client/src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // ... остальные цвета
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

### 5. CSS переменные (Tailwind v4 формат)

В `client/src/index.css`:

```css
@layer base {
  :root {
    --background: 0 0% 100%;           /* БЕЗ hsl()! */
    --foreground: 215 25% 15%;
    --primary: 215 100% 50%;
    /* ... */
  }
}
```

### 6. Session конфигурация

```typescript
app.use(session({
  store: new PgStore({
    pool,
    tableName: "session",
    createTableIfMissing: true,
  }),
  secret: process.env.SESSION_SECRET || "your-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,  // ❗ false для HTTP (Vercel/Replit)
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 дней
    sameSite: "lax",
  },
}));
```

### 7. Build скрипты

В `package.json`:

```json
{
  "scripts": {
    "dev": "NODE_ENV=development tsx api/index.ts",
    "build": "vite build && esbuild api/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist",
    "start": "NODE_ENV=production node dist/index.js",
    "db:push": "drizzle-kit push"
  }
}
```

### 8. Vercel конфигурация

Создать `vercel.json`:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/dist/index.js"
    },
    {
      "src": "/(.*)",
      "dest": "/dist/index.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

### 9. Environment Variables (Vercel)

Настроить в Vercel Dashboard:
- `DATABASE_URL` - PostgreSQL connection string (Neon)
- `SESSION_SECRET` - случайная строка для сессий
- `NODE_ENV` - production

---

## 🚀 Автоинициализация

При первом запуске сервера автоматически:

1. **Создается админ пользователь** (если не существует):
   - Username: `admin`
   - Password: `admin2025`

2. **Создается дефолтный контент** для всех секций:
   - hero.title, hero.subtitle, hero.description
   - collections.title, collections.description
   - why_us.title, why_us.description
   - production.title, production.description
   - contact.title, contact.description
   - footer.description

Код автоинициализации в `api/init-admin.ts` и `api/storage.ts` (метод `initializeDefaultContent()`).

---

## 🌍 Интернационализация (i18n)

### Language Provider
```typescript
// client/src/components/language-provider.tsx
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState<'ru' | 'en'>('ru');
  // Сохранение в localStorage
  // ...
};
```

### Использование
```typescript
const { language, setLanguage } = useLanguage();
const content = language === 'ru' ? item.contentRu : item.contentEn;
```

---

## 📱 Telegram уведомления

При отправке формы (catalog request или contact request):

```typescript
async function sendToTelegram(message: string) {
  const settings = await storage.getTelegramSettings();
  if (!settings?.isEnabled) return;

  const url = `https://api.telegram.org/bot${settings.botToken}/sendMessage`;
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: settings.chatId,
      text: message,
      parse_mode: 'HTML'
    })
  });
}
```

Формат сообщения:
```
🔔 Новый запрос на каталог!

Коллекция: [Название]
Имя: [Имя клиента]
Телефон: [Телефон]
Email: [Email]
```

---

## 🎯 Особенности реализации

### 1. Условные CSS классы для фонов

В компонентах Home page при рендере секций:

```typescript
const getSectionOverlay = (key: string) => {
  const content = siteContent?.find(c => c.key === key);
  if (!content?.backgroundType || content.backgroundType === 'none') return null;
  
  return {
    type: content.backgroundType,
    color: content.backgroundColor,
    image: content.backgroundImage,
    opacity: content.backgroundOpacity,
    blur: content.backgroundBlur
  };
};

// В JSX:
<section 
  className={!heroOverlay ? "bg-gradient-to-r from-blue-600 to-purple-600" : ""}
  style={heroOverlay ? {
    backgroundColor: heroOverlay.type === 'color' ? heroOverlay.color : undefined,
    backgroundImage: heroOverlay.type === 'image' ? `url(${heroOverlay.image})` : undefined,
    // ...
  } : {}}
>
```

### 2. Защита роутов

Middleware для проверки аутентификации:

```typescript
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session?.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

// Использование:
app.get("/api/collections/all", requireAuth, async (req, res) => {
  // ...
});
```

### 3. Обработка загрузки изображений

Изображения коллекций - массив URL (string[]):
- Можно вставлять прямые ссылки (Unsplash, Cloudinary, etc.)
- Или интегрировать object storage (Replit Object Storage)

### 4. Формы с валидацией

Пример формы запроса каталога:

```typescript
const form = useForm<z.infer<typeof insertCatalogRequestSchema>>({
  resolver: zodResolver(insertCatalogRequestSchema.extend({
    name: z.string().min(2, "Минимум 2 символа"),
    phone: z.string().min(10, "Некорректный телефон"),
    email: z.string().email("Некорректный email"),
  })),
  defaultValues: {
    collectionId: collection.id,
    name: "",
    phone: "",
    email: "",
  },
});
```

---

## 🧪 Тестирование перед деплоем

### Локальный production test:

```bash
npm run build
NODE_ENV=production PORT=5001 node dist/index.js
```

Проверить:
- ✅ Сервер запускается без ошибок
- ✅ Главная страница загружается
- ✅ API endpoints отвечают
- ✅ Админ-панель работает
- ✅ База данных подключается

---

## 📦 Deployment на Vercel

### 1. Подготовка БД
Создать PostgreSQL на Neon.tech:
- Скопировать CONNECTION STRING
- Добавить в Vercel Environment Variables как `DATABASE_URL`

### 2. Push в GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git push
```

### 3. Deploy на Vercel
- Импортировать проект из GitHub
- Настроить Environment Variables:
  - `DATABASE_URL`
  - `SESSION_SECRET`
  - `NODE_ENV=production`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### 4. Запуск миграций БД
После деплоя:
```bash
npm run db:push
```

### 5. Проверка
- Открыть deployed URL
- Войти в админку: admin/admin2025
- Поменять пароль в Settings
- Настроить Telegram (опционально)

---

## ✅ Чеклист для создания проекта

- [ ] Создать структуру папок (api/, client/, shared/)
- [ ] Установить зависимости (package.json)
- [ ] Настроить TypeScript (tsconfig.json)
- [ ] Настроить Tailwind (tailwind.config.ts)
- [ ] Создать схему БД (shared/schema.ts)
- [ ] Создать backend:
  - [ ] Подключение к БД (api/db.ts)
  - [ ] Storage layer (api/storage.ts)
  - [ ] API routes (api/routes.ts)
  - [ ] Vite setup с динамическими импортами (api/vite.ts)
  - [ ] Автоинициализация (api/init-admin.ts)
  - [ ] Главный файл сервера (api/index.ts)
- [ ] Создать frontend:
  - [ ] Настроить роутинг (App.tsx)
  - [ ] Создать Language Provider
  - [ ] Страница Home (публичный сайт)
  - [ ] Страница Login
  - [ ] Страница Admin (с табами)
  - [ ] shadcn/ui компоненты
- [ ] Добавить все относительные импорты с `.js`
- [ ] Убедиться что Vite импорты динамические
- [ ] Настроить гибкие пути для dist/public
- [ ] Создать vercel.json
- [ ] Протестировать production build локально
- [ ] Deploy на Vercel
- [ ] Запустить миграции БД
- [ ] Проверить работу сайта и админки

---

## 🔒 Безопасность

- Все пароли хешируются через bcrypt (10 rounds)
- Сессии хранятся в PostgreSQL
- API endpoints защищены middleware
- CORS настроен корректно
- SQL injection защита через Drizzle ORM
- XSS защита через React (автоматический escaping)

---

## 📚 Полезные команды

```bash
# Development
npm run dev              # Запуск dev сервера

# Production
npm run build           # Сборка
npm run start           # Запуск production

# Database
npm run db:push         # Применить схему к БД
npm run db:push --force # Force push (если data loss)
npm run db:studio       # Открыть Drizzle Studio

# Git
git add .
git commit -m "message"
git push
```

---

## 🎨 Кастомизация

Для адаптации под другие проекты изменить:
1. Схему БД в `shared/schema.ts`
2. API endpoints в `api/routes.ts`
3. Frontend страницы в `client/src/pages/`
4. Цветовую схему в `client/src/index.css`
5. Контент по умолчанию в `api/storage.ts` (initializeDefaultContent)

---

**Этот проект полностью готов к деплою на Vercel! Все критические проблемы (импорты, пути, Vite) решены.**
