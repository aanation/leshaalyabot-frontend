# Структура проекта

## FSD Архитектура

```
src/
├── app/                      # Слой приложения
│   ├── layout/              # Лэйауты
│   │   ├── AppLayout.tsx    # Лэйаут для авторизованных
│   │   ├── AuthLayout.tsx   # Лэйаут для гостей
│   │   └── index.ts
│   ├── provider/            # Провайдеры
│   │   ├── AuthProvider/    # Провайдер авторизации
│   │   │   ├── AuthProvider.tsx
│   │   │   ├── context.tsx
│   │   │   ├── types.ts
│   │   │   ├── useAuth.ts
│   │   │   └── index.ts
│   │   ├── ThemeProvider/   # Провайдер темы MUI
│   │   │   ├── ThemeProvider.tsx
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── routes/              # Роутинг
│   │   ├── AppRoutes.tsx    # Главный роутер
│   │   ├── RouteGuards.tsx  # Guards для защиты роутов
│   │   ├── routes.tsx       # Декларация роутов
│   │   ├── types.ts
│   │   └── index.ts
│   ├── Startup.tsx          # Точка входа
│   └── index.ts
│
├── pages/                    # Слой страниц
│   ├── LoadingPage/         # Страница загрузки
│   ├── WelcomePage/         # Страница приветствия
│   └── HomePage/            # Главная страница
│
├── entities/                 # Слой сущностей
│   └── Auth/                # Сущность авторизации
│       ├── api/             # API методы
│       │   ├── consts.ts    # Query keys
│       │   └── index.ts     # Хуки и функции API
│       ├── types.ts         # Типы
│       └── index.ts
│
└── shared/                   # Общий слой
    ├── api/                 # API клиент
    │   ├── client.ts        # Axios клиент
    │   ├── queryClient.ts   # React Query клиент
    │   └── index.ts
    ├── constants/           # Константы
    │   ├── routes.ts        # Роуты
    │   ├── storage.ts       # Ключи для localStorage
    │   └── index.ts
    └── helpers/             # Вспомогательные функции
        ├── authStore.ts     # Стор для JWT токенов
        └── index.ts
```

## Потоки данных

### Авторизация

```
1. Инициализация приложения
   ↓
2. AuthProvider проверяет наличие JWT в localStorage
   ↓
3. Если токена нет → читает initData из Telegram WebApp
   ↓
4. Отправляет POST /api/login { initData }
   ↓
5. Получает { accessToken } и сохраняет в authStore
   ↓
6. Запрашивает профиль пользователя GET /api/users/me
   ↓
7. Устанавливает статус: loading → guest/user
```

### HTTP запросы

```
Компонент
   ↓
useQuery/useMutation
   ↓
API функция (get/post/patch/put/del)
   ↓
Axios client (добавляет JWT токен)
   ↓
Interceptors (обрабатывает 401)
   ↓
Сервер
```

## Добавление функционала

### Новая страница

1. Создать компонент: `src/pages/NewPage/NewPage.tsx`
2. Добавить роут: `src/shared/constants/routes.ts`
3. Импортировать: `src/app/routes/routes.tsx`
4. Выбрать guard: `GuestOnlyRoute` или `PrivateRoute`

### Новая сущность

1. Создать папку: `src/entities/NewEntity/`
2. Типы: `types.ts`
3. API: `api/index.ts` и `api/consts.ts`
4. Экспорт: `index.ts`

### Новый API endpoint

```typescript
// src/entities/NewEntity/api/consts.ts
export const newEntityKeys = {
  all: ['newEntity'] as const,
  list: () => [...newEntityKeys.all, 'list'] as const,
  detail: (id: number) => [...newEntityKeys.all, 'detail', id] as const,
}

// src/entities/NewEntity/api/index.ts
import { useQuery } from '@tanstack/react-query'
import { get } from '@/shared/api'
import { newEntityKeys } from './consts'

export const useGetNewEntity = (id: number) => {
  return useQuery({
    queryKey: newEntityKeys.detail(id),
    queryFn: () => get(`/api/new-entity/${id}`),
  })
}
```
