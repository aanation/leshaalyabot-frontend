import dayjs, { type Dayjs } from 'dayjs'
import type { TransactionType, Currency } from '@/entities/Transaction'

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  RUB: '₽',
  RSD: 'RSD',
  EUR: '€',
  USD: '$',
}

/**
 * Форматирует сумму транзакции с разрядными разделителями
 * @param amount - Сумма (с учетом знака)
 * @param currency - Валюта счета
 * @returns Отформатированная строка с знаком и валютой
 */
export const formatAmount = (
  amount: number,
  _type?: TransactionType,
  currency: Currency = 'RUB'
): string => {
  const absAmount = Math.abs(amount)
  const formatted = absAmount
    .toFixed(2)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  const symbol = CURRENCY_SYMBOLS[currency]
  const sign = amount >= 0 ? '+' : '-'
  return `${sign}${formatted} ${symbol}`
}

/**
 * Форматирует дату и время транзакции
 * @param dateString - ISO строка даты
 * @returns Отформатированная строка даты
 */
export const formatDate = (dateString: string): string => {
  return dayjs(dateString).format('DD.MM.YYYY HH:mm')
}

/**
 * Форматирует дату для отображения в фильтрах (только дата, без времени)
 * @param date - Dayjs объект
 * @returns Отформатированная строка даты
 */
export const formatFilterDate = (date: Dayjs): string => {
  return date.format('DD.MM.YYYY')
}
