import { rupiah } from '../utils/format.js'
import chalk from 'chalk'

export function category (menu) {
  console.log('\n====================================')
  console.log(chalk.cyan.bold('           MENU CATEGORIES'))
  console.log('====================================')

  const categories = [...new Set(menu.map(element => element.category))]

  categories.forEach((category, i) => {
    console.log(chalk.yellow(`    ${String(i + 1).padEnd(3)} ${category.padEnd(26)}`))
  })

  console.log('===================================')

  return categories
}

export function menuName (selection, menu) {
  const foods = menu.filter(({ category }) => category === selection)

  console.log('\n=====================================')
  console.log(chalk.cyan.bold(`  ${selection.padStart((34 + selection.length) / 2).padEnd(34)} `))
  console.log('=====================================')

  foods[0].items.forEach(({ name, price }, i) => {
    console.log(`  ${i + 1}. ${chalk.yellow(name)}`)
    console.log(`     Price: ${rupiah(price)}`)
  })

  console.log('=====================================')
}