import chalk from 'chalk'

export default function home () {
  console.log('====================================')
  console.log(chalk.red.bold('               WENDY\'S             '))
  console.log(chalk.cyan.bold('         FOOD ORDERING SYSTEM       '))
  console.log('====================================')
  console.log(chalk.yellow('\n    1. Menu List                    '))
  console.log(chalk.yellow('    2. Shopping Cart                '))
  console.log(chalk.yellow('    3. Order History                '))
  console.log(chalk.yellow('    4. Exit                         '))
  console.log('\n====================================')
}