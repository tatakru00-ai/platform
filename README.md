# studio. platform — Backend

## Quick Start

### Требования
- Node.js 18+ (https://nodejs.org)
- npm (идёт с Node.js)

### Установка

```bash
# 1. Перейти в папку backend
cd backend

# 2. Установить зависимости
npm install

# 3. Создать базу данных
npm run db:init

# 4. Заполнить начальными данными
npm run db:seed

# 5. Запустить сервер
npm start
```

### Проверка

Открыть в браузере:
```
http://localhost:3000/api/health
```

Должен вернуться JSON:
```json
{
  "status": "ok",
  "database": { "users": 13, "modules": 8, "lessons": 55 }
}
```

### Учётные записи (после seed)

| Роль | Email | Пароль |
|------|-------|--------|
| Админ | admin@studio.ru | admin123 |
| Куратор | anna.kzl@gmail.com | curator123 |
| Ученик | katenovik@mail.ru | student123 |

### Структура проекта

```
backend/
├── server.js           # Express сервер
├── package.json        # Зависимости
├── .env                # Настройки (порт, путь к БД)
├── public/             # Сюда положить platform_v48.html как index.html
├── db/
│   ├── schema.sql      # Схема таблиц
│   ├── connection.js   # Подключение к SQLite
│   ├── init.js         # npm run db:init
│   ├── seed.js         # npm run db:seed
│   └── platform.db     # Файл БД (создаётся после init)
└── routes/             # API роуты (Day 2-4)
    ├── auth.js         # Day 2
    ├── modules.js      # Day 3
    └── progress.js     # Day 4
```

### Подключение фронтенда

1. Скопировать `platform_v48.html` в папку `public/index.html`
2. Перезапустить сервер
3. Открыть `http://localhost:3000`

### Следующие шаги

- **Day 2**: Authentication — login endpoint, JWT, session
- **Day 3**: Modules & Lessons API — CRUD endpoints
- **Day 4**: Progress API — save/load student progress

### Технологии

- **Express** — веб-фреймворк
- **better-sqlite3** — быстрая SQLite без внешних зависимостей
- **bcryptjs** — хэширование паролей
- **cors** — кросс-доменные запросы
- **dotenv** — переменные окружения

SQLite выбран для MVP — один файл, нулевая настройка.  
При росте можно перейти на PostgreSQL, изменив только `db/connection.js`.
