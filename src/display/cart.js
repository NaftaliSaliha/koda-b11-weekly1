import { items } from '../data/data.js'
import { rupiah } from '../utils/format.js'
import chalk from 'chalk'

export function cart () {
  console.log('\n====================================')
  console.log(chalk.cyan.bold('               CART'))
  console.log('====================================')

  if (items.length === 0) {
    console.log(chalk.yellow('         Your cart is empty\n'))
    return 0
  }

  let total = 0

  items.forEach((element, i) => {
    const subtotal = element.price * element.quantity

    console.log(`  ${i + 1}. ${element.name}`)
    console.log(`     Price    : ${rupiah(element.price)}`)
    console.log(`     Quantity : ${element.quantity}`)
    console.log(`     Subtotal : ${rupiah(subtotal)}`)

    total += subtotal
  })

  console.log('====================================')
  console.log(chalk.green.bold(`  TOTAL: ${rupiah(total)}`))
  console.log('====================================')

  return total
}