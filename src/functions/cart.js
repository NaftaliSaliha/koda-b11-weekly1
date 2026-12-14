import { items } from '../data/data.js'

export default function addCart (name, price, quantity) {
  const existingItem = items.find(element => element.name === name)

  if (existingItem) {
    existingItem.quantity = existingItem.quantity + quantity
  } else {
    items.push({ name, price, quantity })
  }
}