# Примеры использования

## Работа с авторизацией

### Использование хука useAuth

```typescript
import { useAuth } from '@/app/provider'

const MyComponent = () => {
  const { status, profile, logout } = useAuth()

  if (status === 'loading') {
    return <div>Загрузка...</div>
  }

  if (status === 'guest') {
    return <div>Вы не авторизованы</div>
  }

  return (
    <div>
      <p>Привет, {profile?.firstName}!</p>
      <button onClick={logout}>Выйти</button>
    </div>
  )
}
```

### Ручной логин (если нужно)

```typescript
import { useAuth } from '@/app/provider'

const LoginButton = () => {
  const { login } = useAuth()

  const handleLogin = async () => {
    const token = 'your-jwt-token'
    await login(token)
  }

  return <button onClick={handleLogin}>Войти</button>
}
```

## React Query

### Простой GET запрос

```typescript
// src/entities/Tasks/api/index.ts
import { useQuery } from '@tanstack/react-query'
import { get } from '@/shared/api'

export const tasksKeys = {
  all: ['tasks'] as const,
  list: () => [...tasksKeys.all, 'list'] as const,
}

export const useGetTasks = () => {
  return useQuery({
    queryKey: tasksKeys.list(),
    queryFn: () => get<Task[]>('/api/tasks'),
  })
}

// Использование в компоненте
const TasksList = () => {
  const { data, isLoading, error } = useGetTasks()

  if (isLoading) return <CircularProgress />
  if (error) return <div>Ошибка загрузки</div>

  return (
    <div>
      {data?.map(task => (
        <div key={task.id}>{task.title}</div>
      ))}
    </div>
  )
}
```

### POST запрос с мутацией

```typescript
// src/entities/Tasks/api/index.ts
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { post } from '@/shared/api'

interface CreateTaskDto {
  title: string
  description: string
}

export const useCreateTask = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateTaskDto) =>
      post<CreateTaskDto, Task>('/api/tasks', { data: dto }),
    onSuccess: () => {
      // Инвалидируем список задач после создания
      qc.invalidateQueries({ queryKey: tasksKeys.list() })
    },
  })
}

// Использование
const CreateTaskForm = () => {
  const createTask = useCreateTask()

  const handleSubmit = async (data: CreateTaskDto) => {
    try {
      await createTask.mutateAsync(data)
      alert('Задача создана!')
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ... */}
    </form>
  )
}
```

### PATCH/PUT запрос

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patch } from '@/shared/api'

export const useUpdateTask = (id: number) => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (dto: Partial<Task>) =>
      patch<Partial<Task>, Task>(`/api/tasks/${id}`, { data: dto }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tasksKeys.detail(id) })
      qc.invalidateQueries({ queryKey: tasksKeys.list() })
    },
  })
}
```

### DELETE запрос

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { del } from '@/shared/api'

export const useDeleteTask = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => del(`/api/tasks/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tasksKeys.list() })
    },
  })
}

// Использование
const DeleteButton = ({ taskId }: { taskId: number }) => {
  const deleteTask = useDeleteTask()

  const handleDelete = async () => {
    if (confirm('Удалить задачу?')) {
      await deleteTask.mutateAsync(taskId)
    }
  }

  return (
    <Button onClick={handleDelete} disabled={deleteTask.isPending}>
      Удалить
    </Button>
  )
}
```

## Telegram WebApp SDK

### Управление темой

```typescript
import WebApp from '@twa-dev/sdk'
import { useEffect } from 'react'

const useThemeSync = () => {
  useEffect(() => {
    // Устанавливаем цвет темы
    WebApp.setHeaderColor(WebApp.themeParams.bg_color || '#ffffff')
    WebApp.setBackgroundColor(WebApp.themeParams.bg_color || '#ffffff')
  }, [])
}
```

### Главная кнопка

```typescript
import WebApp from '@twa-dev/sdk'
import { useEffect } from 'react'

const CheckoutPage = () => {
  useEffect(() => {
    // Настраиваем кнопку
    WebApp.MainButton.setText('Оплатить')
    WebApp.MainButton.color = '#007AFF'
    WebApp.MainButton.onClick(handleCheckout)
    WebApp.MainButton.show()

    return () => {
      WebApp.MainButton.hide()
      WebApp.MainButton.offClick(handleCheckout)
    }
  }, [])

  const handleCheckout = () => {
    console.log('Оплата...')
  }

  return <div>Checkout</div>
}
```

### Кнопка "Назад"

```typescript
import WebApp from '@twa-dev/sdk'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const DetailsPage = () => {
  const navigate = useNavigate()

  useEffect(() => {
    WebApp.BackButton.onClick(() => navigate(-1))
    WebApp.BackButton.show()

    return () => {
      WebApp.BackButton.hide()
      WebApp.BackButton.offClick(() => navigate(-1))
    }
  }, [navigate])

  return <div>Details</div>
}
```

### Haptic Feedback

```typescript
import WebApp from '@twa-dev/sdk'

const Button = ({ onClick, children }) => {
  const handleClick = () => {
    WebApp.HapticFeedback.impactOccurred('light')
    onClick()
  }

  return <button onClick={handleClick}>{children}</button>
}
```

### Получение данных пользователя

```typescript
import WebApp from '@twa-dev/sdk'

const UserInfo = () => {
  const user = WebApp.initDataUnsafe.user

  return (
    <div>
      <p>ID: {user?.id}</p>
      <p>Имя: {user?.first_name}</p>
      <p>Username: {user?.username}</p>
    </div>
  )
}
```

## Роутинг

### Навигация

```typescript
import { useNavigate } from 'react-router-dom'
import { ROUTES_DICTIONARY } from '@/shared/constants'

const MyComponent = () => {
  const navigate = useNavigate()

  const goToHome = () => {
    navigate(ROUTES_DICTIONARY.home)
  }

  return <button onClick={goToHome}>На главную</button>
}
```

### Получение параметров

```typescript
import { useParams } from 'react-router-dom'

// Роут: /tasks/:taskId
const TaskPage = () => {
  const { taskId } = useParams<{ taskId: string }>()

  return <div>Task ID: {taskId}</div>
}
```

### Query параметры

```typescript
import { useSearchParams } from 'react-router-dom'

const FilteredList = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const filter = searchParams.get('filter') || 'all'

  const handleFilterChange = (newFilter: string) => {
    setSearchParams({ filter: newFilter })
  }

  return <div>Current filter: {filter}</div>
}
```

## MUI компоненты

### Базовый пример

```typescript
import { Box, Typography, Button, TextField } from '@mui/material'
import { useState } from 'react'

const LoginForm = () => {
  const [email, setEmail] = useState('')

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom>
        Вход
      </Typography>

      <TextField
        fullWidth
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        sx={{ mb: 2 }}
      />

      <Button variant="contained" fullWidth>
        Войти
      </Button>
    </Box>
  )
}
```
