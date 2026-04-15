# Bookshop

Одностраничный интернет-магазин книг на основе [Google Books API](https://developers.google.com/books).

## Технологии

- **Webpack 5** — сборка, минификация JS и CSS, обработка изображений
- **Sass (SCSS)** — CSS-препроцессор с BEM-методологией
- **Babel** — транспиляция ES6+ для поддержки старых браузеров
- **ESLint** — линтер JavaScript
- **Webpack Dev Server** — локальный сервер с HMR

## Функциональность

- Слайдер баннеров с автопрокруткой каждые 5 секунд, навигацией по точкам
- Список категорий с активным состоянием
- Загрузка книг из Google Books API по выбранной категории
- Ленивая загрузка: по 6 книг, кнопка «Load more»
- Карточка книги: обложка, автор, заголовок, рейтинг, описание, цена
- Корзина с сохранением в `localStorage`
- Значок-бейдж на иконке корзины
- Адаптивная вёрстка (mobile / tablet / desktop)

## Установка и запуск

### 1. Клонировать репозиторий

```bash
git clone <repo-url>
cd bookshop
```

### 2. Установить зависимости

```bash
npm install
```

### 3. Настроить API-ключ

Скопируй файл `.env.example` в `.env` и вставь свой ключ:

```bash
cp .env.example .env
```

Содержимое `.env`:

```
GOOGLE_BOOKS_API_KEY=your_google_books_api_key_here
```

Получить ключ можно в [Google Cloud Console](https://console.cloud.google.com/):
1. Создать проект (или выбрать существующий)
2. Перейти в **APIs & Services → Library**
3. Найти и включить **Books API**
4. Перейти в **APIs & Services → Credentials → Create Credentials → API key**

### 4. Запустить dev-сервер

```bash
npm run dev
```

Сайт откроется на [http://localhost:3000](http://localhost:3000)

### 5. Сборка для продакшна

```bash
npm run build
```

Результат попадёт в папку `dist/` — JS и CSS минифицированы.

## Структура проекта

```
bookshop/
├── src/
│   ├── index.html              # HTML-шаблон
│   ├── assets/                 # Изображения для слайдера
│   ├── js/
│   │   ├── index.js            # Точка входа
│   │   └── modules/
│   │       ├── api.js          # Запросы к Google Books API
│   │       ├── slider.js       # Слайдер с автопрокруткой
│   │       ├── categories.js   # Переключение категорий
│   │       ├── bookList.js     # Загрузка и рендер книг
│   │       ├── bookCard.js     # Карточка книги
│   │       └── cart.js         # Корзина + localStorage
│   └── scss/
│       ├── main.scss
│       ├── _variables.scss
│       ├── _reset.scss
│       ├── _utils.scss
│       ├── _header.scss
│       ├── _slider.scss
│       ├── _catalog.scss
│       └── _book-card.scss
├── .env                        # Секреты (не в git)
├── .env.example                # Шаблон переменных окружения
├── .eslintrc.json
├── .babelrc
├── webpack.config.js
└── package.json
```

## Скрипты

| Команда | Описание |
|---|---|
| `npm run dev` | Запуск dev-сервера с HMR на порту 3000 |
| `npm run build` | Продакшн-сборка в папку `dist/` |
| `npm run lint` | Проверка JS через ESLint |
