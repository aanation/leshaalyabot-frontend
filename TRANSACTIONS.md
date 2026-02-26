# Добавлен функционал транзакций

## ✅ Что было сделано

### 1. Установлены пакеты
- `@mui/x-date-pickers` - компоненты выбора даты от MUI
- `dayjs` - библиотека для работы с датами

### 2. Создана entity Transaction (FSD)

**Типы** (`src/entities/Transaction/types.ts`):
- `Transaction` - тип транзакции
- `TransactionType` - 'expense' | 'topup' | 'correction'
- `TransactionsResponse` - ответ API с данными и пагинацией
- `Pagination` - информация о пагинации
- `TransactionsFilters` - фильтры для запроса
- `CategoriesResponse` - список категорий

**API** (`src/entities/Transaction/api/`):
- `useGetTransactions(filters)` - хук для получения транзакций с фильтрацией и пагинацией
- `useGetCategories()` - хук для получения списка категорий
- `transactionKeys` - query keys для React Query

### 3. Создан widget TransactionsTable

**Компонент** (`src/widgets/TransactionsTable/TransactionsTable.tsx`):
- ✅ Таблица с транзакциями (MUI Table)
- ✅ Фильтрация по категориям (MUI Select)
- ✅ Фильтрация по диапазону дат (MUI DatePicker)
- ✅ Пагинация (MUI TablePagination)
- ✅ Цветовая индикация типов транзакций (Chip)
- ✅ Форматирование сумм и дат
- ✅ Loading состояния (CircularProgress)
- ✅ Empty states

**Особенности:**
- Русская локализация дат (dayjs/locale/ru)
- Адаптивный дизайн (Stack с breakpoints)
- Цветовое кодирование:
  - Расход (expense) - красный
  - Пополнение (topup) - зеленый
  - Корректировка (correction) - синий

### 4. Обновлена HomePage

Заменена заглушка на полноценную страницу с:
- Заголовком и информацией о пользователе
- Кнопкой выхода
- Таблицей транзакций с фильтрами

## 📊 Структура компонента TransactionsTable

```tsx
<Box>
  {/* Фильтры */}
  <Paper>
    <Stack>
      <Select> {/* Категории */}
      <DatePicker> {/* Дата от */}
      <DatePicker> {/* Дата до */}
    </Stack>
  </Paper>

  {/* Таблица */}
  <TableContainer>
    <Table>
      <TableHead> {/* Заголовки */}
      <TableBody> {/* Данные или Loading/Empty */}
    </Table>
    <TablePagination> {/* Пагинация */}
  </TableContainer>
</Box>
```

## 🔧 API интеграция

### Endpoints используемые:
1. `GET /transactions?startDate=...&endDate=...&page=...&limit=...`
2. `GET /categories`

### React Query:
- Автоматический retry (3 попытки)
- Кеширование запросов
- Refetch при возврате на страницу
- Query keys для инвалидации кеша

## 🎨 UX/UI детали

### Фильтрация:
- **Категории**: Dropdown с полным списком + "Все категории"
- **Даты**: MUI DatePicker с русской локализацией
- Фильтры применяются автоматически при изменении

### Таблица:
- **Колонки**: Дата, Тип, Категория, Сумма, Комментарий, Пользователь
- **Сортировка**: По умолчанию по дате (настраивается на бэкенде)
- **Hover эффект** на строках для лучшей читаемости

### Пагинация:
- Настраиваемое количество строк: 10, 20, 50, 100
- Отображение текущей страницы и общего количества
- Русская локализация текстов

### Состояния:
- **Loading**: CircularProgress по центру таблицы
- **Empty**: Сообщение "Транзакций не найдено"
- **Error**: Сообщение об ошибке загрузки

## 📱 Адаптивность

- Фильтры складываются в колонку на мобильных (xs)
- Таблица прокручивается горизонтально на узких экранах
- Container с maxWidth="xl" для больших экранов

## 🚀 Использование

```tsx
import { TransactionsTable } from '@/widgets/TransactionsTable'

// В любом компоненте
<TransactionsTable />
```

Компонент полностью автономный, не требует дополнительных props.

## 📝 Типы данных

Все типы согласованы со Swagger API:
- Строгая типизация TypeScript
- Валидация на уровне компилятора
- Автокомплит в IDE

## ✨ Готово к использованию!

Страница полностью функциональна и готова к работе с реальным API.
