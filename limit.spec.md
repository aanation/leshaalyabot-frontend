# Спецификация: Лимиты расходов (Expense Limits)

## Описание

Система лимитов позволяет устанавливать ограничения на расходы в определенные временные периоды как общие, так и в разрезе категорий. Поддерживается контроль соблюдения лимитов и уведомления о превышениях.

**Ключевые возможности:**
- Установка общего лимита на все расходы в периоде
- Установка лимитов по отдельным категориям в рамках периода
- Поддержка перекрывающихся лимитов (недельные + месячные)
- Предупреждения при приближении к лимиту
- Уведомления при превышении лимита

---

## Структура данных

### Таблица: `expense_limits`

Основная таблица с общими параметрами лимита.

| Поле | Тип | Описание | Ограничения |
|------|-----|----------|-------------|
| `id` | BIGSERIAL | Уникальный идентификатор лимита | PRIMARY KEY |
| `account_id` | BIGINT | ID счета | NOT NULL, FK → accounts(id) ON DELETE CASCADE |
| `start_date` | TIMESTAMP | Начало действия лимита | NOT NULL |
| `end_date` | TIMESTAMP | Окончание действия лимита | NOT NULL |
| `total_expenses_limit` | NUMERIC(10,2) | Общий лимит на расходы | NOT NULL, CHECK (total_expenses_limit > 0) |
| `warning_threshold` | INTEGER | Порог предупреждения в процентах (0-100) | CHECK (warning_threshold >= 0 AND warning_threshold <= 100) |
| `name` | TEXT | Название лимита (опционально) | |
| `created_at` | TIMESTAMP | Дата создания | NOT NULL, DEFAULT NOW() |

**Constraints:**
```sql
CHECK (start_date < end_date)
CHECK (total_expenses_limit > 0)
CHECK (warning_threshold >= 0 AND warning_threshold <= 100)
```

**Индексы:**
```sql
CREATE INDEX idx_expense_limits_dates ON expense_limits(account_id, start_date, end_date);
CREATE INDEX idx_expense_limits_account ON expense_limits(account_id);
```

---

### Таблица: `expense_limit_categories`

Лимиты по категориям в рамках общего лимита.

| Поле | Тип | Описание | Ограничения |
|------|-----|----------|-------------|
| `id` | BIGSERIAL | Уникальный идентификатор | PRIMARY KEY |
| `expense_limit_id` | BIGINT | ID родительского лимита | NOT NULL, FK → expense_limits(id) ON DELETE CASCADE |
| `category_id` | BIGINT | ID категории (NULL = неклассифицированные) | FK → categories(id) ON DELETE CASCADE |
| `amount_limit` | NUMERIC(10,2) | Лимит по категории | NOT NULL, CHECK (amount_limit > 0) |
| `created_at` | TIMESTAMP | Дата создания | NOT NULL, DEFAULT NOW() |

**Constraints:**
```sql
CHECK (amount_limit > 0)
UNIQUE (expense_limit_id, category_id) -- одна категория один раз в лимите
```

**Индексы:**
```sql
CREATE INDEX idx_limit_categories_limit_id ON expense_limit_categories(expense_limit_id);
CREATE INDEX idx_limit_categories_category_id ON expense_limit_categories(category_id);
```

---

## Бизнес-логика

### 1. Определение нарушения лимита

**Общий лимит нарушен:**
```
SUM(расходы за период start_date..end_date по account_id) > total_expenses_limit
```

**Лимит по категории нарушен:**
```
SUM(расходы категории за период start_date..end_date по account_id) > amount_limit
```

### 2. Получение активных лимитов

Для заданной даты `D` активными считаются все лимиты где:
```
start_date <= D <= end_date
```

**Важно:** Перекрывающиеся лимиты - это нормально (фича, не баг).

Пример:
```
Лимит 1: 01.03-07.03 (неделя), total: 5000₽
Лимит 2: 01.03-31.03 (месяц), total: 20000₽
```
05.03 проверяются ОБА лимита независимо.

### 3. Предупреждения

При `warning_threshold` установленном (например, 80):
```
если current_expenses >= total_expenses_limit * (warning_threshold / 100):
  показать предупреждение "Израсходовано 80% лимита"
```

### 4. Проверка при добавлении расхода

**В боте:**
1. Найти все активные лимиты на текущую дату
2. Для каждого лимита:
   - Проверить общий лимит
   - Проверить лимит по категории расхода (если есть)
   - Проверить порог предупреждения
3. Показать предупреждения/ошибки

**Через API:**
- Аналогично, но возвращать статус в response

---

## Примеры использования

### Пример 1: Месячный лимит с категориями

```json
{
  "account_id": 1,
  "start_date": "2026-03-01T00:00:00Z",
  "end_date": "2026-03-31T23:59:59Z",
  "total_expenses_limit": 50000,
  "warning_threshold": 80,
  "name": "Март 2026",
  "categories": [
    { "category_id": 2, "amount_limit": 15000 },  // Продукты
    { "category_id": 5, "amount_limit": 10000 },  // Транспорт
    { "category_id": null, "amount_limit": 5000 } // Прочее
  ]
}
```

### Пример 2: Недельный лимит без категорий

```json
{
  "account_id": 1,
  "start_date": "2026-03-03T00:00:00Z",
  "end_date": "2026-03-09T23:59:59Z",
  "total_expenses_limit": 12000,
  "warning_threshold": 90,
  "name": "Неделя 1-9 марта"
}
```

### Пример 3: Перекрывающиеся лимиты

```
Лимит A: 01.03-31.03, total: 100000₽ (месячный)
Лимит B: 01.03-07.03, total: 20000₽  (первая неделя)
Лимит C: 08.03-14.03, total: 25000₽ (вторая неделя)

05.03: проверяются лимиты A и B
10.03: проверяются лимиты A и C
```

---

## API эндпоинты (будущее)

### `GET /expense-limits`
Получить все лимиты (с фильтрацией по account_id, активным на дату)

### `POST /expense-limits`
Создать новый лимит

### `PATCH /expense-limits/:id`
Обновить лимит

### `DELETE /expense-limits/:id`
Удалить лимит

### `GET /expense-limits/:id/status`
Получить текущий статус лимита (сколько потрачено, процент использования, нарушения)

---

## Интеграция с ботом

При добавлении расхода:

1. **Получить активные лимиты** для текущей даты и account
2. **Рассчитать текущие расходы** за период каждого лимита
3. **Проверить превышения:**
   - Общий лимит
   - Лимит по категории расхода
4. **Показать предупреждения:**
   ```
   ⚠️ Внимание! Превышен лимит "Март 2026":
   - Общий лимит: 52000₽ / 50000₽
   - Продукты: 16000₽ / 15000₽
   ```

5. **Предупреждения по порогу:**
   ```
   ℹ️ Израсходовано 85% недельного лимита (17000₽ / 20000₽)
   ```

---

## Миграция

Файл: `migrations/011_create_expense_limits.sql`

Содержит:
1. Создание таблицы `expense_limits`
2. Создание таблицы `expense_limit_categories`
3. Создание всех индексов
4. Добавление constraints

---

## Типы TypeScript

```typescript
export interface ExpenseLimit {
  id: bigint;
  account_id: bigint;
  start_date: Date;
  end_date: Date;
  total_expenses_limit: number;
  warning_threshold: number | null;
  name: string | null;
  created_at: Date;
}

export interface ExpenseLimitCategory {
  id: bigint;
  expense_limit_id: bigint;
  category_id: bigint | null;
  amount_limit: number;
  created_at: Date;
}

export interface ExpenseLimitWithCategories extends ExpenseLimit {
  categories: ExpenseLimitCategory[];
}

export interface ExpenseLimitStatus {
  limit: ExpenseLimitWithCategories;
  total_spent: number;
  total_percentage: number;
  is_exceeded: boolean;
  is_warning: boolean;
  category_statuses: Array<{
    category_id: bigint | null;
    category_name: string;
    limit: number;
    spent: number;
    percentage: number;
    is_exceeded: boolean;
  }>;
}
```

---

## Валидация

### При создании/обновлении лимита:

- ✅ `start_date < end_date`
- ✅ `total_expenses_limit > 0`
- ✅ `warning_threshold` между 0 и 100 (если указан)
- ✅ `account_id` существует
- ✅ Все `category_id` в categories существуют (или null)
- ✅ Все `limit` в categories > 0
- ✅ Нет дублирующихся категорий в одном лимите

### При проверке лимитов:

- Учитываются только транзакции типа `expense`
- Транзакции фильтруются по `account_id` и периоду `[start_date, end_date]`
- Категория `null` означает неклассифицированные расходы

---

## Приоритет реализации

1. ✅ Миграции БД
2. ✅ Schema типы
3. ✅ Repository слой
4. ✅ API эндпоинты
5. ✅ Интеграция в бота
6. ✅ Тесты

