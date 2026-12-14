import { historyOrder } from '../data/data.js'
import { rupiah } from '../utils/format.js'
import chalk from 'chalk'

export default function history () {
  console.log('\n====================================')
  console.log(chalk.cyan.bold('            ORDER HISTORY'))
  console.log('====================================')

  if (historyOrder.length === 0) {
    console.log(chalk.yellow('        No order history found\n'))
    return
  }

  historyOrder.forEach((order, i) => {
    console.log('\n-------------------------------------')
    console.log(`  ORDER #${String(i + 1).padEnd(25)}`)
    console.log('-------------------------------------')
    console.log(`  Transaction ID : ${order.transactionId}`)
    console.log(`  Date           : ${order.date}`)
    console.log('-------------------------------------')

    order.items.forEach(element => {
      const subtotal = element.price * element.quantity

      console.log(`  ${element.name}`)
      console.log(`    Price    : ${rupiah(element.price)}`)
      console.log(`    Quantity : ${element.quantity}`)
      console.log(`    Subtotal : ${rupiah(subtotal)}`)
    })

    console.log('------------------------------------')
    console.log(`  Total      : ${rupiah(order.total)}`)
    console.log(`  Paid       : ${rupiah(order.payment)}`)
    console.log(`  Change     : ${rupiah(order.change)}`)
    console.log('------------------------------------')
  })
}
