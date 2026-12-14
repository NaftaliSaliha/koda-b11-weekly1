import { rl } from './src/utils/prompt.js'
import home from './src/display/home.js'
import { category, menuName } from './src/display/menu.js'
import history from './src/display/history.js'
import { confirm, quantity, selectOption } from './src/utils/validation.js'
import addCart from './src/functions/cart.js'
import { cart } from './src/display/cart.js'
import { getMenu } from './src/data/data.js'
import { processCheckout } from './src/functions/checkout.js'
import chalk from 'chalk'

async function main () {
  try {
    const menu = await getMenu()
    let start = true

    do {
      home()
      const selection = await selectOption('Enter your choice: ', 4)

      switch (selection) {
      case 1: {
        let check = 'y'

        while (check === 'y') {
          const categories = category(menu)
          const chooseCat = await selectOption('\nInput selection: ', categories.length)

          menuName(categories[chooseCat - 1], menu)

          const foods = menu.filter(element =>
            element.category === categories[chooseCat - 1]
          )

          const chooseFood = await selectOption('\nEnter your choice: ', foods[0].items.length)

          const chooseQuantity = await quantity()
          const { name, price } = foods[0].items[chooseFood - 1]
          addCart(name, price, chooseQuantity)

          console.log('\n==============================')
          console.log(chalk.cyan.bold('        CONFIRMATION        '))
          console.log('==============================')
          check = await confirm('\nWould you like to choose another menu? (y/n): ')
        }

        const total = cart()
        if (total > 0) {
          await processCheckout()
        }
      }
        break

      case 2: {
        const total = cart()
        if (total > 0) {
          await processCheckout()
        }
      }
        break

      case 3:
        history()
        break

      case 4:
        console.log('\n====================================')
        console.log(chalk.cyan.bold('   Thank you for visiting Wendy\'s'))
        console.log('====================================')
        start = false
        break
      }
    } while (start)
  } catch (error) {
    console.log(chalk.red('\nError:', error.message))
  }

  rl.close()
}

main()