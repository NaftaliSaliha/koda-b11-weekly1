import prompt from './prompt.js'
import chalk from 'chalk'

function valid (selection, max) {
  return new Promise((resolve, reject) => {
    if (
      Number.isInteger(selection) === false ||
      selection < 1 ||
      selection > max
    ) {
      reject(chalk.red('Option is not available\n'))
    } else {
      resolve(selection)
    }
  })
}

export async function confirm (question) {
  let answer = await prompt(question)

  while (
    answer.toLowerCase() !== 'y' &&
    answer.toLowerCase() !== 'n'
  ) {
    console.log(chalk.red('Option is not available\n'))
    answer = await prompt(question)
  }

  return answer.toLowerCase()
}

export async function selectOption (question, max) {
  let selection

  do {
    selection = Number(await prompt(question))

    try {
      selection = await valid(selection, max)
    } catch (error) {
      console.log(chalk.red(error.message))
      selection = 0
    }
  } while (selection === 0)

  return selection
}

export async function quantity () {
  let value = 0

  while (Number.isSafeInteger(value) === false || value <= 0) {
    value = Number(await prompt('Enter quantity: '))

    if (Number.isSafeInteger(value) === false || value <= 0) {
      console.log(chalk.red('Invalid quantity.\n'))
    }
  }

  return value
}