export async function getMenu () {
  const data = await fetch('https://raw.githubusercontent.com/NaftaliSaliha/koda-b11-weekly1/e35204a8c2f55880ab00234e8c91f3285de6a9d3/menu.json')
    .then(result => result.json())

  if (Array.isArray(data) === false || data.length === 0) {
    throw new Error('Menu data is empty or invalid.')
  }

  return data
}

export const items = []
export const historyOrder = []
