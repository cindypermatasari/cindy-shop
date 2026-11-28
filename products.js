const PRODUCTS = [
  {
    "id": 1,
    "name": "Dress A-line Classic",
    "category": "Dress & Gamis",
    "price": 89000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 2,
    "name": "Gamis Minimalis Everyday",
    "category": "Dress & Gamis",
    "price": 129000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 3,
    "name": "Dress Floral Collection",
    "category": "Dress & Gamis",
    "price": 109000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 4,
    "name": "Gamis Premium",
    "category": "Dress & Gamis",
    "price": 99000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 5,
    "name": "Dress Casual Classic",
    "category": "Dress & Gamis",
    "price": 119000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 6,
    "name": "Gamis Daily Everyday",
    "category": "Dress & Gamis",
    "price": 79000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 7,
    "name": "Dress Midi Collection",
    "category": "Dress & Gamis",
    "price": 139000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 8,
    "name": "Gamis Modern",
    "category": "Dress & Gamis",
    "price": 149000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 9,
    "name": "Dress Linen Classic",
    "category": "Dress & Gamis",
    "price": 95000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 10,
    "name": "Gamis Elegan Everyday",
    "category": "Dress & Gamis",
    "price": 115000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 11,
    "name": "Blouse Basic Classic",
    "category": "Blouse & Kemeja",
    "price": 94000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 12,
    "name": "Kemeja Oversize Everyday",
    "category": "Blouse & Kemeja",
    "price": 134000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 13,
    "name": "Blouse Puff Sleeve Collection",
    "category": "Blouse & Kemeja",
    "price": 114000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 14,
    "name": "Kemeja Linen",
    "category": "Blouse & Kemeja",
    "price": 104000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 15,
    "name": "Blouse Korea Classic",
    "category": "Blouse & Kemeja",
    "price": 124000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 16,
    "name": "Kemeja Casual Everyday",
    "category": "Blouse & Kemeja",
    "price": 84000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 17,
    "name": "Blouse Ruffle Collection",
    "category": "Blouse & Kemeja",
    "price": 144000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 18,
    "name": "Kemeja Stripe",
    "category": "Blouse & Kemeja",
    "price": 154000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 19,
    "name": "Blouse Polos Classic",
    "category": "Blouse & Kemeja",
    "price": 100000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 20,
    "name": "Kemeja Premium Everyday",
    "category": "Blouse & Kemeja",
    "price": 120000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 21,
    "name": "Tunik Basic Classic",
    "category": "Tunik",
    "price": 99000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 22,
    "name": "Tunik Linen Everyday",
    "category": "Tunik",
    "price": 139000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 23,
    "name": "Tunik Button Collection",
    "category": "Tunik",
    "price": 119000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 24,
    "name": "Tunik Floral",
    "category": "Tunik",
    "price": 109000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 25,
    "name": "Tunik Oversize Classic",
    "category": "Tunik",
    "price": 129000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 26,
    "name": "Tunik Modern Everyday",
    "category": "Tunik",
    "price": 89000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 27,
    "name": "Tunik Casual Collection",
    "category": "Tunik",
    "price": 149000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 28,
    "name": "Tunik Premium",
    "category": "Tunik",
    "price": 159000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 29,
    "name": "Tunik Stripe Classic",
    "category": "Tunik",
    "price": 105000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 30,
    "name": "Tunik Daily Everyday",
    "category": "Tunik",
    "price": 125000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 31,
    "name": "Pashmina Ceruty Classic",
    "category": "Hijab",
    "price": 104000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 32,
    "name": "Hijab Voal Everyday",
    "category": "Hijab",
    "price": 144000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 33,
    "name": "Pashmina Plisket Collection",
    "category": "Hijab",
    "price": 124000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 34,
    "name": "Segi Empat Premium",
    "category": "Hijab",
    "price": 114000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 35,
    "name": "Hijab Motif Classic",
    "category": "Hijab",
    "price": 134000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 36,
    "name": "Bergo Daily Everyday",
    "category": "Hijab",
    "price": 94000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 37,
    "name": "Pashmina Basic Collection",
    "category": "Hijab",
    "price": 154000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 38,
    "name": "Hijab Sport",
    "category": "Hijab",
    "price": 164000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 39,
    "name": "Voal Motif Classic",
    "category": "Hijab",
    "price": 110000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 40,
    "name": "Pashmina Jersey Everyday",
    "category": "Hijab",
    "price": 130000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 41,
    "name": "Celana Kulot Classic",
    "category": "Celana",
    "price": 109000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 42,
    "name": "Celana Straight Everyday",
    "category": "Celana",
    "price": 149000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 43,
    "name": "Wide Leg Pants Collection",
    "category": "Celana",
    "price": 129000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 44,
    "name": "Celana Linen",
    "category": "Celana",
    "price": 119000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 45,
    "name": "Celana High Waist Classic",
    "category": "Celana",
    "price": 139000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 46,
    "name": "Celana Palazzo Everyday",
    "category": "Celana",
    "price": 99000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 47,
    "name": "Jeans Wanita Collection",
    "category": "Celana",
    "price": 159000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 48,
    "name": "Celana Cargo",
    "category": "Celana",
    "price": 169000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 49,
    "name": "Celana Basic Classic",
    "category": "Celana",
    "price": 115000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 50,
    "name": "Celana Premium Everyday",
    "category": "Celana",
    "price": 135000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 51,
    "name": "Rok Plisket Classic",
    "category": "Rok",
    "price": 114000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 52,
    "name": "Rok A-line Everyday",
    "category": "Rok",
    "price": 154000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 53,
    "name": "Rok Span Collection",
    "category": "Rok",
    "price": 134000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 54,
    "name": "Rok Linen",
    "category": "Rok",
    "price": 124000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 55,
    "name": "Rok Maxi Classic",
    "category": "Rok",
    "price": 144000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 56,
    "name": "Rok Denim Everyday",
    "category": "Rok",
    "price": 104000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 57,
    "name": "Rok Casual Collection",
    "category": "Rok",
    "price": 164000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 58,
    "name": "Rok Layer",
    "category": "Rok",
    "price": 174000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 59,
    "name": "Rok Premium Classic",
    "category": "Rok",
    "price": 120000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 60,
    "name": "Rok Daily Everyday",
    "category": "Rok",
    "price": 140000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 61,
    "name": "Cardigan Knit Classic",
    "category": "Outer & Cardigan",
    "price": 119000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 62,
    "name": "Outer Linen Everyday",
    "category": "Outer & Cardigan",
    "price": 159000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 63,
    "name": "Blazer Casual Collection",
    "category": "Outer & Cardigan",
    "price": 139000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 64,
    "name": "Outer Kimono",
    "category": "Outer & Cardigan",
    "price": 129000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 65,
    "name": "Cardigan Basic Classic",
    "category": "Outer & Cardigan",
    "price": 149000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 66,
    "name": "Vest Wanita Everyday",
    "category": "Outer & Cardigan",
    "price": 109000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 67,
    "name": "Outer Premium Collection",
    "category": "Outer & Cardigan",
    "price": 169000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 68,
    "name": "Cardigan Oversize",
    "category": "Outer & Cardigan",
    "price": 179000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 69,
    "name": "Blazer Minimalis Classic",
    "category": "Outer & Cardigan",
    "price": 125000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 70,
    "name": "Outer Daily Everyday",
    "category": "Outer & Cardigan",
    "price": 145000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 71,
    "name": "Setelan Casual Classic",
    "category": "Setelan",
    "price": 124000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 72,
    "name": "Setelan Knit Everyday",
    "category": "Setelan",
    "price": 164000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 73,
    "name": "Setelan Linen Collection",
    "category": "Setelan",
    "price": 144000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 74,
    "name": "Setelan Two Piece",
    "category": "Setelan",
    "price": 134000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 75,
    "name": "Setelan Formal Classic",
    "category": "Setelan",
    "price": 154000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 76,
    "name": "Setelan Daily Everyday",
    "category": "Setelan",
    "price": 114000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 77,
    "name": "Setelan Premium Collection",
    "category": "Setelan",
    "price": 174000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 78,
    "name": "Setelan Modest",
    "category": "Setelan",
    "price": 184000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 79,
    "name": "Setelan Relaxed Classic",
    "category": "Setelan",
    "price": 130000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 80,
    "name": "Setelan Modern Everyday",
    "category": "Setelan",
    "price": 150000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 81,
    "name": "Kaos Basic Classic",
    "category": "Kaos & Atasan",
    "price": 129000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 82,
    "name": "Kaos Oversize Everyday",
    "category": "Kaos & Atasan",
    "price": 169000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 83,
    "name": "Atasan Rib Collection",
    "category": "Kaos & Atasan",
    "price": 149000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 84,
    "name": "Kaos Stripe",
    "category": "Kaos & Atasan",
    "price": 139000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 85,
    "name": "Atasan Casual Classic",
    "category": "Kaos & Atasan",
    "price": 159000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 86,
    "name": "Kaos Premium Everyday",
    "category": "Kaos & Atasan",
    "price": 119000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 87,
    "name": "Atasan Knit Collection",
    "category": "Kaos & Atasan",
    "price": 179000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 88,
    "name": "Kaos Polos",
    "category": "Kaos & Atasan",
    "price": 189000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 89,
    "name": "Atasan Daily Classic",
    "category": "Kaos & Atasan",
    "price": 135000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 90,
    "name": "Kaos Relaxed Everyday",
    "category": "Kaos & Atasan",
    "price": 155000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 91,
    "name": "Tote Bag Classic",
    "category": "Tas & Aksesori",
    "price": 134000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 92,
    "name": "Shoulder Bag Everyday",
    "category": "Tas & Aksesori",
    "price": 174000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 93,
    "name": "Sling Bag Collection",
    "category": "Tas & Aksesori",
    "price": 154000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 94,
    "name": "Mini Bag",
    "category": "Tas & Aksesori",
    "price": 144000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 95,
    "name": "Dompet Wanita Classic",
    "category": "Tas & Aksesori",
    "price": 164000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 96,
    "name": "Belt Minimalis Everyday",
    "category": "Tas & Aksesori",
    "price": 124000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 97,
    "name": "Kacamata Fashion Collection",
    "category": "Tas & Aksesori",
    "price": 184000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 98,
    "name": "Inner Hijab",
    "category": "Tas & Aksesori",
    "price": 194000,
    "description": "Desain modern dengan sentuhan simpel dan mudah dipadukan. Cocok untuk gaya kasual maupun semi-formal.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 99,
    "name": "Bros Hijab Classic",
    "category": "Tas & Aksesori",
    "price": 140000,
    "description": "Model pilihan Cindy Shop dengan tampilan rapi dan nyaman digunakan. Ketersediaan ukuran mengikuti stok toko.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  },
  {
    "id": 100,
    "name": "Pouch Organizer Everyday",
    "category": "Tas & Aksesori",
    "price": 160000,
    "description": "Pilihan fashion nyaman untuk menemani aktivitas sehari-hari. Periksa detail bahan, warna, dan ukuran sebelum memesan.",
    "sizes": [
      "All Size"
    ],
    "colors": [
      "Cream",
      "Black",
      "Mocca"
    ],
    "image": ""
  }
];
