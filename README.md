# Leshalyabot Frontend

Telegram Mini App на React + TypeScript + Vite + MUI

## Технологии

- **React 19** - UI библиотека
- **TypeScript** - типизация
- **Vite** - сборщик
- **Material-UI (MUI)** - UI компоненты
- **React Router** - роутинг
- **TanStack Query (React Query)** - управление серверным состоянием
- **Axios** - HTTP клиент
- **Telegram WebApp SDK** - интеграция с Telegram

## Архитектура

Проект использует архитектуру **Feature-Sliced Design (FSD)**:

```
src/
├── app/                    # Конфигурация приложения
│   ├── layout/            # Layouts (AppLayout, AuthLayout)
│   ├── provider/          # Providers (AuthProvider, ThemeProvider)
│   ├── routes/            # Роутинг и guards
│   └── Startup.tsx        # Точка входа приложения
├── pages/                  # Страницы приложения
│   ├── LoadingPage/       # Страница загрузки
│   ├── WelcomePage/       # Страница для гостей
│   └── HomePage/          # Главная страница для авторизованных
├── entities/               # Бизнес-сущности
│   └── Auth/              # Сущность авторизации
│       ├── api/           # API запросы
│       └── types.ts       # Типы данных
├── shared/                 # Переиспользуемый код
│   ├── api/               # API клиент и конфигурация
│   ├── constants/         # Константы приложения
│   └── helpers/           # Вспомогательные функции
```

## Авторизация

Приложение использует JWT авторизацию через Telegram WebApp:

1. При запуске читается `initData` из Telegram WebApp
2. Если JWT токен есть в localStorage - используется он
3. Если нет - отправляется запрос `POST /api/login` с `initData`
4. В ответ приходит `{ accessToken: string }` который сохраняется
5. При ошибке - пользователь считается гостем

### Статусы авторизации

- `loading` - загрузка данных пользователя
- `guest` - неавторизованный пользователь
- `user` - авторизованный пользователь

### Route Guards

- `GuestOnlyRoute` - только для неавторизованных
- `PrivateRoute` - только для авторизованных

## Переменные окружения

Создайте файл `.env` в корне проекта:

```env
VITE_API_URL=http://localhost:3000
VITE_PORT=8888
VITE_ALLOWED_HOST=frontoct.aiavramenko.org
```

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка для production
npm run build

# Предпросмотр production сборки
npm run preview
```

## API клиент

HTTP клиент на базе Axios с автоматической подстановкой JWT токена в заголовки и обработкой ошибок авторизации (401).

Доступные методы:
- `get<T>(url, config?)`
- `post<T>(url, config?)`
- `patch<T>(url, config?)`
- `put<T>(url, config?)`
- `del<T>(url, config?)`

## Использование React Query

```typescript
import { useQuery } from '@tanstack/react-query'
import { get } from '@/shared/api'

const useGetData = () => {
  return useQuery({
    queryKey: ['data'],
    queryFn: () => get<DataType>('/api/data'),
  })
}
```

## Добавление новой страницы

1. Создайте компонент страницы в `src/pages/`
2. Добавьте роут в `src/shared/constants/routes.ts`
3. Импортируйте и добавьте в `src/app/routes/routes.tsx`
4. Выберите нужный guard (GuestOnlyRoute, PrivateRoute или публичный)

## Telegram WebApp SDK

SDK автоматически инициализируется через скрипт в `index.html`. Доступ к API через:

```typescript
import WebApp from '@twa-dev/sdk'

// Получение initData
const initData = WebApp.initData

// Управление кнопками
WebApp.MainButton.setText('Продолжить')
WebApp.MainButton.show()
```
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
