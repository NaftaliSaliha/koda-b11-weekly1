# Program Pemesanan Makanan Wendy's
## Deskripsi
Program pemesanan makanan berbasis JavaScript yang memungkinkan pengguna melihat daftar menu, memilih makanan dan minuman, mengelola keranjang, melakukan checkout, serta melihat histori transaksi.

## Menu Utama
1. Daftar Menu
2. Cek Keranjang
3. Histori Pesanan
4. Keluar

## Fitur
- **Daftar Menu**: Menampilkan kategori makanan dan minuman beserta harga
- **Pemesanan**: Memilih menu dan menentukan kuantitas pesanan
- **Keranjang**: Menampilkan daftar pesanan, harga, kuantitas, subtotal, dan total pembayaran
- **Penggabungan Item**: Menggabungkan pesanan dengan produk yang sama secara otomatis dan memperbarui kuantitasnya
- **Checkout**: Mengonfirmasi pesanan dan memproses pembayaran
- **Validasi Pembayaran**: Memastikan nominal pembayaran valid dan mencukupi total pesanan
- **Informasi Transaksi**: Menghasilkan nomor transaksi dan mencatat tanggal pemesanan
- **Kembalian**: Menghitung uang kembalian secara otomatis
- **Histori Pemesanan**: Menampilkan riwayat transaksi beserta detail item, informasi pembayaran, dan kembalian

## Alur Pemesanan
1. **Menampilkan Menu Utama** – Program menampilkan empat pilihan: Daftar Menu, Cek Keranjang, Histori Pesanan, dan Keluar.
2. **Memilih Kategori Menu** – Pilih Daftar Menu untuk menampilkan kategori makanan yang tersedia. Data menu diambil dari file `menu.json`.
3. **Memilih Makanan** – Pilih salah satu kategori untuk menampilkan daftar makanan beserta harganya.
4. **Memasukkan Kuantitas** – Pilih makanan yang diinginkan dan masukkan jumlah pesanan. Program akan memvalidasi pilihan dan kuantitas yang dimasukkan.
5. **Menambahkan ke Keranjang** – Makanan yang dipilih akan ditambahkan ke keranjang. Jika makanan sudah ada, jumlah kuantitasnya akan diperbarui.
6. **Melanjutkan Pemesanan** – Program memberikan pilihan untuk memilih menu lainnya. Jika memilih ya, proses pemilihan makanan akan diulang.
7. **Melihat Keranjang** – Program menampilkan daftar pesanan, harga, kuantitas, subtotal, dan total pembayaran.
8. **Konfirmasi Pesanan** – Pengguna dapat memilih untuk melanjutkan ke proses checkout atau membatalkan pembuatan pesanan. Jika checkout dibatalkan, isi keranjang tetap tersimpan.
9. **Proses Pembayaran** – Pengguna memasukkan nominal pembayaran. Program memvalidasi nominal dan meminta pengguna memasukkan kembali jika pembayaran tidak valid atau kurang dari total pesanan.
10. **Menyelesaikan Transaksi** – Jika pembayaran mencukupi, program membuat ID transaksi, mencatat tanggal pesanan, menyimpan data ke histori pesanan, dan menghitung uang kembalian.
11. **Menampilkan Detail Pembayaran** – Program menampilkan ID transaksi, tanggal, total pesanan, nominal pembayaran, dan uang kembalian.
12. **Kembali ke Menu Utama** – Setelah proses selesai, pengguna kembali ke menu utama untuk melakukan pemesanan baru, mengecek keranjang, atau melihat histori pesanan.

### Pilihan Menu Lainnya
- **Cek Keranjang:** Menampilkan isi keranjang dan memberikan pilihan untuk langsung melanjutkan ke checkout.
- **Histori Pesanan:** Menampilkan daftar transaksi yang telah berhasil diselesaikan beserta detailnya.
- **Keluar:** Mengakhiri program.

## Flowchart Alur Program
```mermaid
flowchart TD

start@{ shape: sm-circ, label: "Start" }
fetch@{ shape: rect, label: "Fetch menu.json" }
valid@{ shape: diam, label: "Data berhasil diambil?" }
error@{ shape: rect, label: "Error" }
home@{ shape: rect, label: "Menu Utama" }
pilih@{ shape: lean-r, label: "pilihan" }

menu@{ shape: diam, label: "pilihan == 1" }
cart@{ shape: diam, label: "pilihan == 2" }
history@{ shape: diam, label: "pilihan == 3" }
exit@{ shape: diam, label: "pilihan == 4" }

category@{ shape: rect, label: "Kategori" }
choosecat@{ shape: lean-r, label: "kategori" }
food@{ shape: rect, label: "Daftar Makanan" }
choosefood@{ shape: lean-r, label: "makanan" }
quantity@{ shape: lean-r, label: "kuantitas" }
validinput@{ shape: diam, label: "kuantitas valid" }
addcart@{ shape: rect, label: "Tambah ke keranjang" }
another@{ shape: diam, label: "Pilih menu lain" }

showcart@{ shape: rect, label: "keranjang" }
empty@{ shape: diam, label: "keranjang kosong" }
confirm@{ shape: diam, label: "checkout" }
total@{ shape: rect, label: "Hitung total belanja" }
payment@{ shape: lean-r, label: "pembayaran" }
validpayment@{ shape: diam, label: "pembayaran valid" }
transaction@{ shape: rect, label: "simpan histori" }
incart@{ shape: rect, label: "kosongkan keranjang" }

showhistory@{ shape: rect, label: "histori" }
invalid@{ shape: rect, label: "Pilihan tidak tersedia" }
stop@{ shape: fr-circ, label: "Stop" }

start --> fetch --> valid
valid -- ya --> home
valid -- tidak --> error --> stop
home --> pilih --> menu
menu -- ya --> category
menu -- tidak --> cart
cart -- ya --> showcart
cart -- tidak --> history
history -- ya --> showhistory --> home
history -- tidak --> exit
exit -- ya --> stop
exit -- tidak --> invalid --> home
category --> choosecat --> food --> choosefood --> quantity --> validinput
validinput -- tidak --> quantity
validinput -- ya --> addcart --> another
another -- ya --> category
another -- tidak --> showcart
showcart --> empty
empty -- ya --> home
empty -- tidak --> confirm
confirm -- tidak --> home
confirm -- ya --> total --> payment --> validpayment
validpayment -- tidak --> payment
validpayment -- ya --> transaction --> incart --> home
```