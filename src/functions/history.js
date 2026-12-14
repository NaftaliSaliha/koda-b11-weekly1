import { items, historyOrder } from '../data/data.js'
import { formatDate } from '../utils/format.js'

export default function addHistory (total, payment) {
  if (Array.isArray(items) === false || items.length === 0) {
    console.log('Invalid cart data.')
    return
  }

  const transaction = {
    transactionId: 'WND-' + String(historyOrder.length + 1).padStart(4, '0'),
    date: formatDate(),
    items: items.map(element => ({ ...element })),
    total: total,
    payment: payment,
    change: payment - total
  }

  historyOrder.push(transaction)
  items.length = 0
}