const readline = require("node:readline")
const { stdin: input, stdout: output } = require("node:process")

const rl = readline.createInterface({ input, output })

function quest(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve)
    })
}

let menu = [
    {
        category: "Sambal Series",
        items: [
            { name: "Chicken Tender", price: 48000 },
            { name: "Chicken Rice Combo", price: 50000 },
            { name: "Chicken Tender Rice Combo", price: 63000 }
        ]
    },
    {
        category: "Food of The Month",
        items: [
            { name: "Special 9 Pcs Fried Chicken", price: 220000 },
            { name: "Wendy's 120K Treat - Fries Edition", price: 213000 }
        ]
    },
    {
        category: "B1G1 & Best Seller",
        items: [
            { name: "Cheeseburger Party", price: 150000 },
            { name: "Nanban Burger Twins", price: 108000 },
            { name: "Burger Pair", price: 84000 },
            { name: "Triple Crunch Rice", price: 106000 },
            { name: "Chicken Potato Mix", price: 109000 },
            { name: "Potato Pair", price: 110000 },
            { name: "Epic Crunch 5 Pcs", price: 128000 },
            { name: "Loaded Potato & Crunch", price: 134000 }
        ]
    },
    {
        category: "The Daily Savers",
        items: [
            { name: "Savory Duo", price: 72000 },
            { name: "Snack Attack", price: 89000 },
            { name: "Potato Mix", price: 123000 },
            { name: "Trio Meal", price: 134000 },
            { name: "Cheesy Mix", price: 111000 },
            { name: "Dave's Epic Combo", price: 106000 },
            { name: "Wendy's Big Feast", price: 173000 }
        ]
    },
    {
        category: "Signature Burger",
        items: [
            { name: "Single Dave's", price: 75000 },
            { name: "Double Dave's", price: 112000 },
            { name: "Classic Chicken Burger", price: 56000 },
            { name: "Spicy Nanban Chicken Burger", price: 54000 },
            { name: "Combo Medium Single Dave's", price: 102000 },
            { name: "Combo Medium Double Dave's", price: 139000 },
            { name: "Combo Medium Classic Chicken Burger", price: 82000 }
        ]
    },
    {
        category: "Bone In Chicken",
        items: [
            { name: "1 Pc Fried Chicken", price: 28000 },
            { name: "5 Pc Fried Chicken", price: 120000 },
            { name: "9 Pc Fried Chicken", price: 221000 },
            { name: "Combo 1 Chicken", price: 48000 },
            { name: "Combo 2 Chicken", price: 66000 }
        ]
    },
    {
        category: "Real Side",
        items: [
            { name: "Spicy Nanban Chicken Rice Bowl", price: 40700 },
            { name: "French Fries Medium", price: 31000 },
            { name: "French Fries Large", price: 34000 },
            { name: "Rice", price: 11000 },
            { name: "Chicken Strips", price: 27500 }
        ]
    },
    {
        category: "Drink",
        items: [
            { name: "Coca-Cola 160z Medium", price: 14400 },
            { name: "Fanta 160z Medium", price: 14400 },
            { name: "Sprite 160z Medium", price: 14400 },
            { name: "Jasmin Tea 160z Medium", price: 14400 },
            { name: "Coca-Cola Can Small", price: 21600 },
            { name: "Minute Maid Pulpy Orange", price: 17600 }
        ]
    }
]

let items = []
let historyOrder = []

function home() {
    console.log("\n=== WENDY'S ===")
    console.log("1. Daftar Menu")
    console.log("2. Cek Keranjang")
    console.log("3. Histori Pesanan")
    console.log("4. Keluar")
}

const rupiah = (number) => {
    return "Rp" + number.toLocaleString("id-ID")
}

const formatDate = () => {
    let date = new Date()

    let day = String(date.getDate()).padStart(2, "0")
    let month = String(date.getMonth() + 1).padStart(2, "0")
    let year = date.getFullYear()

    return `${day}/${month}/${year}`
}

function category(menu) {
    console.log("\n=== DAFTAR MENU ===")

    let cat = [...new Set(menu.map(element => element.category))]

    for (let i = 0; i < cat.length; i++) {
        console.log(i + 1 + ". " + cat[i])
    }

    return cat
}

function menuName(selection, menu) {
    let foods = menu.filter(({ category }) => category === selection)

    console.log("\n=== " + selection + " ===")

    foods[0].items.forEach(({ name, price }, i) => {
        console.log((i + 1) + ". " + name + " - " + rupiah(price))
    })
}

function cart() {
    console.log("\n=== KERANJANG ===")

    if (items.length === 0) {
        console.log("Keranjang kosong")
        return 0
    }

    let total = 0

    items.forEach((element, i) => {
        let subtotal = element.price * element.quantity

        console.log((i + 1) + ". " + element.name)
        console.log("   Harga     : " + rupiah(element.price))
        console.log("   Kuantitas : " + element.quantity)
        console.log("   Subtotal  : " + rupiah(subtotal))

        total = total + subtotal
    })

    console.log("\nTOTAL: " + rupiah(total))

    return total
}

function addCart(name, price, quantity) {
    let existingItem = items.find(element => element.name === name)

    if (existingItem) {
        existingItem.quantity = existingItem.quantity + quantity
    } else {
        items.push({ name, price, quantity })
    }
}

function history() {
    console.log("\n=== HISTORI PESANAN ===")

    if (historyOrder.length === 0) {
        console.log("Belum ada histori pesanan")
        return
    }

    historyOrder.forEach((order, i) => {
        console.log("\n=== PESANAN " + (i + 1) + " ===")
        console.log("ID Transaksi   : " + order.transactionId)
        console.log("Tanggal        : " + order.date)

        order.items.forEach(element => {
            let subtotal = element.price * element.quantity

            console.log("\n- " + element.name)
            console.log("  Harga     : " + rupiah(element.price))
            console.log("  Kuantitas : " + element.quantity)
            console.log("  Subtotal  : " + rupiah(subtotal))
        })

        console.log("\nTotal      : " + rupiah(order.total))
        console.log("Dibayarkan : " + rupiah(order.payment))
        console.log("Kembalian  : " + rupiah(order.change))
    })
}

function addHistory(total, payment) {
    if (Array.isArray(items) === false || items.length === 0) {
        console.log("Data keranjang tidak valid")
        return
    }

    let transaction = {
        transactionId: "WND-" + String(historyOrder.length + 1).padStart(4, "0"),
        date: formatDate(),
        items: items.map(element => ({ ...element })),
        total: total,
        payment: payment,
        change: payment - total
    }

    historyOrder.push(transaction)
    items = []
}

function checkout(callback) {
    return new Promise((resolve, reject) => {
        if (items.length === 0) {
            reject("Keranjang masih kosong")
        } else {
            let total = items.reduce((sum, element) => {
                return sum + (element.price * element.quantity)
            }, 0)

            let payment = 0

            const processPayment = async () => {
                while (payment < total) {
                    let answer = await quest("\nMasukkan nominal pembayaran: Rp")
                    payment = Number(answer)
                    if (Number.isSafeInteger(payment) == false || payment <= 0) {
                        console.log("Masukkan nominal pembayaran yang valid")
                        payment = 0
                    } else if (payment < total) {
                        console.log("Uang pembayaran kurang " + rupiah(total - payment))
                    }
                }

                callback(total, payment)
                resolve("\nPesanan berhasil dibuat!")
            }

            processPayment().catch(reject)
        }
    })
}

const ans = {
    valid: function (selection, max) {
        return new Promise((resolve, reject) => {
            if (selection < 1 || selection > max || Number.isInteger(selection) == false) {
                reject("Pilihan tidak tersedia")
            } else {
                resolve(selection)
            }
        })
    },

    confirm: async function (question) {
        let answer = await quest(question)
        while (answer.toLowerCase() !== "y" && answer.toLowerCase() !== "n") {
            console.log("Pilihan tidak tersedia")
            answer = await quest(question)
        }

        return answer.toLowerCase()
    },

    processCheckout: async function () {
        let conf = await this.confirm("\nApakah ingin membuat pesanan? (y/n): ")

        if (conf === "y") {
            try {
                let message = await checkout(addHistory)
                console.log(message)

                let transaction = historyOrder[historyOrder.length - 1]

                console.log("\n=== PEMBAYARAN ===")
                console.log("Transaction ID : " + transaction.transactionId)
                console.log("Date           : " + transaction.date)
                console.log("Total          : " + rupiah(transaction.total))
                console.log("Dibayarkan     : " + rupiah(transaction.payment))
                console.log("Kembalian      : " + rupiah(transaction.change))
            } catch (error) {
                console.log(error)
            }
        } else {
            console.log("Pesanan belum dibuat")
        }
    }
}

async function main() {
    let start = true

    do {
        home()

        let selection = Number(await quest("Masukkan pilihan: "))

        switch (selection) {
            case 1: {
                let check = "y"

                while (check === "y") {
                    let categories = category(menu)
                    let chooseCat = 0

                    do {
                        chooseCat = Number(await quest("\nMasukkan pilihan: "))

                        try {
                            chooseCat = await ans.valid(chooseCat, categories.length)
                        } catch (error) {
                            console.log(error)
                            chooseCat = 0
                        }
                    } while (chooseCat === 0)

                    menuName(categories[chooseCat - 1], menu)

                    let chooseFood = 0
                    let foods = menu.filter(element =>
                        element.category === categories[chooseCat - 1]
                    )

                    do {
                        chooseFood = Number(await quest("\nMasukkan pilihan: "))
                        chooseFood = await ans.valid(chooseFood, foods[0].items.length)
                            .then(result => result).catch(error => {
                                console.log(error)
                                return 0
                            })
                    } while (chooseFood === 0)

                    let validQ = false
                    let chooseQuantity = 0

                    while (validQ === false) {
                        chooseQuantity = await quest("Masukkan kuantitas: ")
                        chooseQuantity = Number(chooseQuantity)

                        if (Number.isSafeInteger(chooseQuantity) && chooseQuantity > 0) {
                            validQ = true
                        } else {
                            console.log("Kuantitas tidak valid\n")
                        }
                    }

                    let { name, price } = foods[0].items[chooseFood - 1]
                    addCart(name, price, chooseQuantity)
                    console.log("\n=== KONFIRMASI ===")
                    check = await ans.confirm("\nApakah ingin pilih menu lain? (y/n): ")
                }

                cart()

                if (items.length > 0) {
                    await ans.processCheckout()
                }
                break
            }
            case 2:
                let total = cart()
                if (total > 0) {
                    await ans.processCheckout()
                }
                break
            case 3:
                history()
                break
            case 4:
                console.log("\nTerima Kasih\n")
                start = false
                break
            default:
                console.log("\nPilihan tidak tersedia")
                break
        }
    } while (start)

    rl.close()
}

main()