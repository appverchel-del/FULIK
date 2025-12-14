# ChatGPT Clone — AI‑чат с интеграцией Excel (XLSX)

Приложение на Next.js 16 (App Router) с анимированным светлым UI, локальной базой SQLite и поддержкой чтения/записи Excel. Проект ориентирован на офлайн‑работу: данные и Excel‑файл хранятся локально, что удобно для демонстраций и внутренних инструментов.

## Основные возможности
- Чаты с сохранением истории в `SQLite`
- Упоминания диапазонов Excel: `@Sheet!A1:B3` и `Sheet!A1:B3`
- Чтение диапазонов и предпросмотр листов
- Безопасная запись в Excel только после явного подтверждения
- Генеративные UI‑инструменты (табличные предпросмотры, модалки)
- Потоковые ответы из OpenAI (при наличии `OPENAI_API_KEY`)
- Гладкая анимированная светлая тема

## Технологии
- Next.js `16.0.10` (App Router, Node runtime)
- React `19`
- `shadcn/ui` компоненты
- `better-sqlite3` для локальной БД
- `xlsx` для работы с Excel
- `ai` (OpenAI streaming)
- Tailwind CSS 4 + кастомные анимации

## Требования
- Node.js 18+
- Папка `data/` с файлом `example.xlsx`
- Опционально: переменная `OPENAI_API_KEY`

## Установка и запуск
```
npm install
npm run dev
```
Откройте в браузере `http://localhost:3000`.

## Переменные окружения
- `OPENAI_API_KEY` — ключ OpenAI. Без него ответы модели не генерируются, но UI и локальная логика работают.

## Структура проекта
```
app/
  api/
    chat/route.ts        # Чат: стриминг из OpenAI и сохранение сообщений
    threads/route.ts     # CRUD тредов
    messages/route.ts    # Получение сообщений по треду
  layout.tsx             # Глобальный Layout и подключение анимаций
  page.tsx               # Стартовая страница
components/
  chat/                  # Окно чата, ввод, сообщения
  threads/               # Сайдбар с чатами
  tools/                 # Генеративные инструменты (таблицы)
  ui/                    # Библиотека UI
db/
  db.ts                  # Инициализация базы
  threads.ts             # Операции с тредами
  messages.ts            # Операции с сообщениями
xlsx/
  reader.ts              # Чтение Excel
  writer.ts              # Запись Excel
ai/
  tools.ts               # Описание инструментов
  systemPrompt.ts        # Системный промпт
lib/
  ranges.ts              # Парсер диапазонов
data/
  example.xlsx           # Пример таблицы
  chatgpt-clone.db      # SQLite (создаётся автоматически)
```

## UI и анимации
- Фон: класс `white-animated` на `<body>` с плавными градиентами
- Движущиеся «blobs»: контейнер `.motion-bg.white` (`app/globals.css`)
- Доступные утилиты: `bg-animated`, `text-gradient`, `glow-animated`

## Работа с Excel
- Упоминания диапазонов: `@SheetName!A1:B3` или `SheetName!A1:B3`
- Чтение: `readSpreadsheetRange` — возвращает 2D‑массив ячеек и метаданные
- Предпросмотр листа: `getSheetPreview`
- Запись:
  1. `requestWriteConfirmation` — запрос подтверждения
  2. `writeSpreadsheetCell` или `writeSpreadsheetRange` — запись после подтверждения

## API эндпоинты
- `POST /api/chat` — принимает `{ messages, threadId }`, стримит ответ модели, сохраняет в БД
- `GET /api/threads` — список тредов
- `POST /api/threads` — создать тред `{ title }`
- `PUT /api/threads` — переименовать тред `{ id, title }`
- `DELETE /api/threads?id=...` — удалить тред
- `GET /api/messages?threadId=...` — получить сообщения треда

## Команды
- `npm run dev` — режим разработки
- `npm run build` — сборка
- `npm run start` — запуск сборки
- `npm run lint` — линтинг

## Решение проблем
- Консоль `TypeError: network error`:
  - Убедитесь, что dev‑сервер запущен (`npm run dev`)
  - Проверьте корректность путей API (`/api/...`)
  - Убедитесь, что файл `data/example.xlsx` существует
  - Если используется OpenAI — проверьте `OPENAI_API_KEY`
- Запись в Excel не работает:
  - Нет подтверждения действия
  - Не существует указанный лист или диапазон
  - Файл `example.xlsx` открыт другим процессом

## Настройка и кастомизация
- Тема и анимации: редактируйте `app/globals.css`
- Тексты и метаданные: `app/layout.tsx`
- Структура данных: `db/*.ts`
- Инструменты AI: `ai/tools.ts`

## Безопасность
- Ключи и секреты в переменных окружения
- Не логировать чувствительные данные
- Подтверждение перед любыми операциями записи/удаления

## Развёртывание
- Vercel/Node: стандартный `next build && next start`
- Локальные артефакты (SQLite, Excel) должны быть доступны в окружении

## Лицензия
MIT
