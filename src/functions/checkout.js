import { rupiah } from '../utils/format.js'
import { items } from '../data/data.js'
import prompt from '../utils/prompt.js'
import { confirm } from '../utils/validation.js'
import addHistory from './history.js'
import { historyOrder } from '../data/data.js'
import chalk from 'chalk'

export function checkout (callback) {
  return new Promise((resolve, reject) => {
    if (items.length === 0) {
      reject('Your cart is empty.')
    } else {
      const total = items.reduce((sum, element) => {
        return sum + (element.price * element.quantity)
      }, 0)

      let payment = 0

      const processPayment = async () => {
        while (payment < total) {
          const answer = await prompt('\nEnter payment amount: Rp')
          payment = Number(answer)

          if (Number.isSafeInteger(payment) === false || payment <= 0) {
            console.log(chalk.red('Please enter a valid payment amount.'))
            payment = 0
          } else if (payment < total) {
            console.log(chalk.red('Insufficient payment. Remaining: ' + rupiah(total - payment)))
          }
        }

        callback(total, payment)
        resolve(chalk.green('\nOrder successfully placed!'))
      }

      processPayment().catch(reject)
    }
  })
}

export async function processCheckout () {
  const conf = await confirm('\nWould you like to place this order? (y/n): ')

  if (conf === 'y') {
    try {
      const message = await checkout(addHistory)
      console.log(message)

      const transaction = historyOrder[historyOrder.length - 1]

      console.log('\n====================================')
      console.log(chalk.cyan.bold('           PAYMENT DETAILS'))
      console.log('====================================')
      console.log(`  Transaction ID : ${transaction.transactionId}`)
      console.log(`  Date           : ${transaction.date}`)
      console.log(`  Total          : ${rupiah(transaction.total)}`)
      console.log(`  Paid           : ${rupiah(transaction.payment)}`)
      console.log(`  Change         : ${rupiah(transaction.change)}`)
      console.log('====================================\n')
    } catch (error) {
      console.log(error)
    }
  } else {
    console.log(chalk.red('Order was not placed.\n'))
  }
}