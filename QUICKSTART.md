# Быстрый старт

## 1. Установка зависимостей

```bash
npm install
```

## 2. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```env
VITE_API_URL=http://localhost:3000
VITE_PORT=8888
VITE_ALLOWED_HOST=frontoct.aiavramenko.org
```

## 3. Запуск dev сервера

```bash
npm run dev
```

Приложение будет доступно по адресу: `http://localhost:8888`

## 4. Тестирование в Telegram

### Локальная разработка

Для тестирования локально используйте ngrok или аналог:

```bash
ngrok http 8888
```

Затем используйте полученный URL в настройках вашего Telegram бота.

### Production

Соберите проект:

```bash
npm run build
```

Файлы будут в папке `dist/`. Разверните их на вашем хостинге.

## 5. Создание Telegram Mini App

1. Откройте [@BotFather](https://t.me/botfather) в Telegram
2. Создайте нового бота: `/newbot`
3. Настройте Mini App: `/newapp`
4. Укажите URL вашего приложения

## Проверка работы

После запуска проверьте:

1. ✅ Приложение открывается
2. ✅ Показывается страница загрузки (Loading)
3. ✅ Если нет токена - попытка авторизации через Telegram
4. ✅ При успешной авторизации - переход на HomePage
5. ✅ При ошибке - показывается WelcomePage

## Отладка

### Проверка Telegram WebApp SDK

Откройте консоль браузера и выполните:

```javascript
console.log(window.Telegram.WebApp.initData)
```

Должна быть строка с initData (если открыто через Telegram) или пустая строка (если в браузере).

### Проверка API запросов

В DevTools → Network смотрите:
- `POST /api/login` - должен вернуть accessToken
- `GET /api/users/me` - должен вернуть данные пользователя

### Проверка localStorage

```javascript
console.log(localStorage.getItem('access_token'))
```

## Полезные команды

```bash
# Запуск dev сервера
npm run dev

# Сборка для production
npm run build

# Предпросмотр production сборки
npm run preview

# Проверка типов
npm run type-check

# Линтинг
npm run lint
```

## Структура URL

- `/` - WelcomePage (для гостей)
- `/home` - HomePage (для авторизованных)

## Следующие шаги

1. Настройте backend endpoint'ы согласно [API.md](./API.md)
2. Изучите примеры использования в [EXAMPLES.md](./EXAMPLES.md)
3. Познакомьтесь с архитектурой в [ARCHITECTURE.md](./ARCHITECTURE.md)
4. Добавьте свои страницы и функционал

## Поддержка

Если возникли проблемы:
1. Проверьте переменные окружения в `.env`
2. Убедитесь что backend работает по адресу `VITE_API_URL`
3. Проверьте CORS настройки на backend
4. Откройте DevTools и проверьте консоль на ошибки
