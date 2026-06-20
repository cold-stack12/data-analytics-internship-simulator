// Mock Relational Database and SQL Engine

// 1. Raw Database Data
export const tables = {
  products: [
  {
    "product_id": 101,
    "product_name": "iPhone 15 Pro",
    "category": "Electronics",
    "price": 999,
    "brand": "Apple",
    "sku": "AAPL-IP15P",
    "rating": 4.8,
    "stock_quantity": 120
  },
  {
    "product_id": 102,
    "product_name": "MacBook Air M3",
    "category": "Electronics",
    "price": 1099,
    "brand": "Apple",
    "sku": "AAPL-MBAM3",
    "rating": 4.9,
    "stock_quantity": 75
  },
  {
    "product_id": 103,
    "product_name": "Sony WH-1000XM5",
    "category": "Audio",
    "price": 349,
    "brand": "Sony",
    "sku": "SONY-XM5",
    "rating": 4.7,
    "stock_quantity": 150
  },
  {
    "product_id": 104,
    "product_name": "Logitech MX Master 3S",
    "category": "Accessories",
    "price": 99,
    "brand": "Logitech",
    "sku": "LOGI-MX3S",
    "rating": 4.6,
    "stock_quantity": 300
  },
  {
    "product_id": 105,
    "product_name": "Dell UltraSharp 27",
    "category": "Electronics",
    "price": 449,
    "brand": "Dell",
    "sku": "DELL-U27",
    "rating": 4.5,
    "stock_quantity": 90
  },
  {
    "product_id": 106,
    "product_name": "iPad Pro 11",
    "category": "Electronics",
    "price": 799,
    "brand": "Apple",
    "sku": "AAPL-IPP11",
    "rating": 4.7,
    "stock_quantity": 110
  },
  {
    "product_id": 107,
    "product_name": "Keychron K2 Keyboard",
    "category": "Accessories",
    "price": 79,
    "brand": "Keychron",
    "sku": "KEYC-K2",
    "rating": 4.4,
    "stock_quantity": 180
  },
  {
    "product_id": 108,
    "product_name": "Anker USB-C Docking Station",
    "category": "Accessories",
    "price": 149,
    "brand": "Anker",
    "sku": "ANKR-USBC",
    "rating": 4.3,
    "stock_quantity": 220
  },
  {
    "product_id": 109,
    "product_name": "Bose QuietComfort Ultra",
    "category": "Audio",
    "price": 429,
    "brand": "Bose",
    "sku": "BOSE-QCU",
    "rating": 4.8,
    "stock_quantity": 85
  },
  {
    "product_id": 110,
    "product_name": "Samsung T7 SSD 2TB",
    "category": "Accessories",
    "price": 159,
    "brand": "Samsung",
    "sku": "SAMS-T7-2T",
    "rating": 4.8,
    "stock_quantity": 250
  },
  {
    "product_id": 111,
    "product_name": "Google Pixel 8 Pro",
    "category": "Electronics",
    "price": 899,
    "brand": "Google",
    "sku": "GOOG-P8P",
    "rating": 4.6,
    "stock_quantity": 130
  },
  {
    "product_id": 112,
    "product_name": "Samsung Galaxy Tab S9",
    "category": "Electronics",
    "price": 749,
    "brand": "Samsung",
    "sku": "SAMS-GTS9",
    "rating": 4.5,
    "stock_quantity": 95
  },
  {
    "product_id": 113,
    "product_name": "Apple Watch Ultra 2",
    "category": "Electronics",
    "price": 799,
    "brand": "Apple",
    "sku": "AAPL-AWU2",
    "rating": 4.7,
    "stock_quantity": 80
  },
  {
    "product_id": 114,
    "product_name": "Lenovo ThinkPad X1 Carbon",
    "category": "Electronics",
    "price": 1349,
    "brand": "Lenovo",
    "sku": "LNV-X1C12",
    "rating": 4.7,
    "stock_quantity": 40
  },
  {
    "product_id": 115,
    "product_name": "ASUS ROG Strix Monitor 32in.",
    "category": "Electronics",
    "price": 599,
    "brand": "ASUS",
    "sku": "ASUS-ROG32",
    "rating": 4.6,
    "stock_quantity": 60
  },
  {
    "product_id": 116,
    "product_name": "JBL Charge 5 Speaker",
    "category": "Audio",
    "price": 179,
    "brand": "JBL",
    "sku": "JBL-CHG5",
    "rating": 4.5,
    "stock_quantity": 140
  },
  {
    "product_id": 117,
    "product_name": "Apple AirPods Pro 2",
    "category": "Audio",
    "price": 249,
    "brand": "Apple",
    "sku": "AAPL-APP2",
    "rating": 4.8,
    "stock_quantity": 200
  },
  {
    "product_id": 118,
    "product_name": "Sonos Beam Soundbar",
    "category": "Audio",
    "price": 449,
    "brand": "Sonos",
    "sku": "SONO-BEAM2",
    "rating": 4.7,
    "stock_quantity": 50
  },
  {
    "product_id": 119,
    "product_name": "Razer DeathAdder V3",
    "category": "Accessories",
    "price": 89,
    "brand": "Razer",
    "sku": "RAZR-DA3",
    "rating": 4.5,
    "stock_quantity": 400
  },
  {
    "product_id": 120,
    "product_name": "CalDigit TS4 Thunderbolt Hub",
    "category": "Accessories",
    "price": 399,
    "brand": "CalDigit",
    "sku": "CALD-TS4",
    "rating": 4.8,
    "stock_quantity": 45
  },
  {
    "product_id": 121,
    "product_name": "Logitech C920 Webcam",
    "category": "Accessories",
    "price": 69,
    "brand": "Logitech",
    "sku": "LOGI-C920",
    "rating": 4.4,
    "stock_quantity": 250
  },
  {
    "product_id": 122,
    "product_name": "Anker 100W USB-C Charger",
    "category": "Accessories",
    "price": 55,
    "brand": "Anker",
    "sku": "ANKR-100W",
    "rating": 4.5,
    "stock_quantity": 350
  },
  {
    "product_id": 123,
    "product_name": "Apple MagSafe Case",
    "category": "Accessories",
    "price": 49,
    "brand": "Apple",
    "sku": "AAPL-MSC",
    "rating": 4.1,
    "stock_quantity": 300
  },
  {
    "product_id": 124,
    "product_name": "Rain Design mStand",
    "category": "Accessories",
    "price": 49,
    "brand": "Rain Design",
    "sku": "RAIN-MSTND",
    "rating": 4.7,
    "stock_quantity": 180
  },
  {
    "product_id": 125,
    "product_name": "TP-Link Deco Mesh System",
    "category": "Networking",
    "price": 229,
    "brand": "TP-Link",
    "sku": "TPLK-DECO",
    "rating": 4.5,
    "stock_quantity": 100
  },
  {
    "product_id": 126,
    "product_name": "Netgear Nighthawk Router",
    "category": "Networking",
    "price": 299,
    "brand": "Netgear",
    "sku": "NTGR-NH",
    "rating": 4.6,
    "stock_quantity": 70
  },
  {
    "product_id": 127,
    "product_name": "Cisco SG350 Switch",
    "category": "Networking",
    "price": 349,
    "brand": "Cisco",
    "sku": "CSCO-SG350",
    "rating": 4.7,
    "stock_quantity": 300
  },
  {
    "product_id": 128,
    "product_name": "Samsung 990 Pro SSD 2TB",
    "category": "Storage",
    "price": 189,
    "brand": "Samsung",
    "sku": "SAMS-990P",
    "rating": 4.8,
    "stock_quantity": 160
  },
  {
    "product_id": 129,
    "product_name": "WD Red Plus NAS 8TB",
    "category": "Storage",
    "price": 179,
    "brand": "Western Digital",
    "sku": "WD-RED8T",
    "rating": 4.5,
    "stock_quantity": 140
  },
  {
    "product_id": 130,
    "product_name": "SanDisk Extreme Pro USB 256GB",
    "category": "Storage",
    "price": 39,
    "brand": "SanDisk",
    "sku": "SNDK-EP256",
    "rating": 4.6,
    "stock_quantity": 500
  },
  {
    "product_id": 131,
    "product_name": "GoPro Hero 12 Black",
    "category": "Electronics",
    "price": 399,
    "brand": "GoPro",
    "sku": "GOPR-H12",
    "rating": 4.6,
    "stock_quantity": 120
  },
  {
    "product_id": 132,
    "product_name": "DJI Mini 4 Pro Drone",
    "category": "Electronics",
    "price": 759,
    "brand": "DJI",
    "sku": "DJI-M4P",
    "rating": 4.8,
    "stock_quantity": 55
  },
  {
    "product_id": 133,
    "product_name": "Kindle Paperwhite 16GB",
    "category": "Electronics",
    "price": 149,
    "brand": "Amazon",
    "sku": "AMZN-KPW16",
    "rating": 4.7,
    "stock_quantity": 240
  },
  {
    "product_id": 134,
    "product_name": "Blue Yeti USB Microphone",
    "category": "Audio",
    "price": 129,
    "brand": "Blue",
    "sku": "BLUE-YETI",
    "rating": 4.5,
    "stock_quantity": 180
  },
  {
    "product_id": 135,
    "product_name": "Audio-Technica AT-LP120X",
    "category": "Audio",
    "price": 349,
    "brand": "Audio-Technica",
    "sku": "AT-LP120X",
    "rating": 4.7,
    "stock_quantity": 40
  },
  {
    "product_id": 136,
    "product_name": "SteelSeries Arctis Nova 7",
    "category": "Audio",
    "price": 179,
    "brand": "SteelSeries",
    "sku": "SS-ARCT7",
    "rating": 4.6,
    "stock_quantity": 110
  },
  {
    "product_id": 137,
    "product_name": "Sony Soundbar HT-S400",
    "category": "Audio",
    "price": 299,
    "brand": "Sony",
    "sku": "SONY-S400",
    "rating": 4.4,
    "stock_quantity": 90
  },
  {
    "product_id": 138,
    "product_name": "Shure SM7B Vocal Mic",
    "category": "Audio",
    "price": 399,
    "brand": "Shure",
    "sku": "SHUR-SM7B",
    "rating": 4.9,
    "stock_quantity": 65
  },
  {
    "product_id": 139,
    "product_name": "Crucial X9 Pro 2TB SSD",
    "category": "Storage",
    "price": 149,
    "brand": "Crucial",
    "sku": "CRUC-X9P2",
    "rating": 4.7,
    "stock_quantity": 210
  },
  {
    "product_id": 140,
    "product_name": "Synology DS224+ NAS",
    "category": "Storage",
    "price": 299,
    "brand": "Synology",
    "sku": "SYNO-DS224",
    "rating": 4.8,
    "stock_quantity": 35
  }
],
  customers: [
  {
    "customer_id": 1,
    "customer_name": "Acme Retail Corp",
    "email": "procurement@acme.com",
    "region": "North America",
    "country": "United States",
    "city": "New York",
    "customer_segment": "Corporate",
    "join_date": "2023-01-15"
  },
  {
    "customer_id": 2,
    "customer_name": "EuroMarket AG",
    "email": "orders@euromarket.de",
    "region": "Europe",
    "country": "Germany",
    "city": "Frankfurt",
    "customer_segment": "Enterprise",
    "join_date": "2023-05-20"
  },
  {
    "customer_id": 3,
    "customer_name": "AsiaTech Trading",
    "email": "import@asiatech.jp",
    "region": "Asia-Pacific",
    "country": "Japan",
    "city": "Tokyo",
    "customer_segment": "Enterprise",
    "join_date": "2022-11-10"
  },
  {
    "customer_id": 4,
    "customer_name": "Andes Logistics Ltd",
    "email": "sourcing@andeslog.cl",
    "region": "Latin America",
    "country": "Chile",
    "city": "Santiago",
    "customer_segment": "Corporate",
    "join_date": "2024-02-18"
  },
  {
    "customer_id": 5,
    "customer_name": "Global Prime Stores",
    "email": "buyers@globalprime.com",
    "region": "North America",
    "country": "United States",
    "city": "Chicago",
    "customer_segment": "Enterprise",
    "join_date": "2023-08-04"
  },
  {
    "customer_id": 6,
    "customer_name": "Nippon Consumer Goods",
    "email": "tokyo-office@nippon.co.jp",
    "region": "Asia-Pacific",
    "country": "Japan",
    "city": "Osaka",
    "customer_segment": "SMB",
    "join_date": "2023-12-01"
  },
  {
    "customer_id": 7,
    "customer_name": "Alpha Retail Group",
    "email": "purchasing@alphagrp.co.uk",
    "region": "Europe",
    "country": "United Kingdom",
    "city": "London",
    "customer_segment": "Corporate",
    "join_date": "2024-01-10"
  },
  {
    "customer_id": 8,
    "customer_name": "Mercado Sur Inc",
    "email": "ventas@mercadosur.ar",
    "region": "Latin America",
    "country": "Argentina",
    "city": "Buenos Aires",
    "customer_segment": "SMB",
    "join_date": "2023-09-25"
  },
  {
    "customer_id": 9,
    "customer_name": "Maple Leaf Electronics",
    "email": "orders@mapleleaftech.ca",
    "region": "North America",
    "country": "Canada",
    "city": "Toronto",
    "customer_segment": "Corporate",
    "join_date": "2023-03-22"
  },
  {
    "customer_id": 10,
    "customer_name": "NordicWave Solutions",
    "email": "procurement@nordicwave.se",
    "region": "Europe",
    "country": "Sweden",
    "city": "Stockholm",
    "customer_segment": "SMB",
    "join_date": "2024-03-01"
  },
  {
    "customer_id": 11,
    "customer_name": "Seoul Digital Hub",
    "email": "purchasing@seouldh.kr",
    "region": "Asia-Pacific",
    "country": "South Korea",
    "city": "Seoul",
    "customer_segment": "Enterprise",
    "join_date": "2022-09-14"
  },
  {
    "customer_id": 12,
    "customer_name": "Rio Grande Distribuidora",
    "email": "compras@riograndedist.br",
    "region": "Latin America",
    "country": "Brazil",
    "city": "Rio de Janeiro",
    "customer_segment": "Corporate",
    "join_date": "2023-07-11"
  },
  {
    "customer_id": 13,
    "customer_name": "Gulf Tech Enterprises",
    "email": "info@gulftechent.ae",
    "region": "Middle East & Africa",
    "country": "United Arab Emirates",
    "city": "Dubai",
    "customer_segment": "Enterprise",
    "join_date": "2023-04-05"
  },
  {
    "customer_id": 14,
    "customer_name": "Pacific Rim Imports",
    "email": "trade@pacificrim.au",
    "region": "Asia-Pacific",
    "country": "Australia",
    "city": "Sydney",
    "customer_segment": "Corporate",
    "join_date": "2023-11-29"
  },
  {
    "customer_id": 15,
    "customer_name": "Rhine Valley IT",
    "email": "einkauf@rhinevalleyit.de",
    "region": "Europe",
    "country": "Germany",
    "city": "Cologne",
    "customer_segment": "Corporate",
    "join_date": "2023-10-18"
  },
  {
    "customer_id": 16,
    "customer_name": "SunTech USA",
    "email": "orders@suntechusa.com",
    "region": "North America",
    "country": "United States",
    "city": "Austin",
    "customer_segment": "SMB",
    "join_date": "2024-02-02"
  },
  {
    "customer_id": 17,
    "customer_name": "Saharan Digital Ltd",
    "email": "sales@saharandigital.ng",
    "region": "Middle East & Africa",
    "country": "Nigeria",
    "city": "Lagos",
    "customer_segment": "SMB",
    "join_date": "2023-06-12"
  },
  {
    "customer_id": 18,
    "customer_name": "Horizon Supplies Asia",
    "email": "supply@horizonasia.sg",
    "region": "Asia-Pacific",
    "country": "Singapore",
    "city": "Singapore",
    "customer_segment": "Enterprise",
    "join_date": "2022-08-30"
  },
  {
    "customer_id": 19,
    "customer_name": "Iberian Tech Group",
    "email": "pedidos@iberiantech.es",
    "region": "Europe",
    "country": "Spain",
    "city": "Madrid",
    "customer_segment": "Corporate",
    "join_date": "2023-12-15"
  },
  {
    "customer_id": 20,
    "customer_name": "Summit Office Solutions",
    "email": "procurement@summitoffice.com",
    "region": "North America",
    "country": "United States",
    "city": "Seattle",
    "customer_segment": "Corporate",
    "join_date": "2023-05-04"
  },
  {
    "customer_id": 21,
    "customer_name": "Auckland Tech Wholesalers",
    "email": "sales@aucklandtech.nz",
    "region": "Asia-Pacific",
    "country": "New Zealand",
    "city": "Auckland",
    "customer_segment": "SMB",
    "join_date": "2024-04-12"
  },
  {
    "customer_id": 22,
    "customer_name": "Alpine Digital Shop",
    "email": "office@alpinedigital.ch",
    "region": "Europe",
    "country": "Switzerland",
    "city": "Zurich",
    "customer_segment": "SMB",
    "join_date": "2023-11-01"
  },
  {
    "customer_id": 23,
    "customer_name": "Cape Town Sourcing Ltd",
    "email": "buy@capetownsource.za",
    "region": "Middle East & Africa",
    "country": "South Africa",
    "city": "Cape Town",
    "customer_segment": "Corporate",
    "join_date": "2024-01-20"
  },
  {
    "customer_id": 24,
    "customer_name": "Inca Supply Chain",
    "email": "import@incasupply.pe",
    "region": "Latin America",
    "country": "Peru",
    "city": "Lima",
    "customer_segment": "Corporate",
    "join_date": "2023-09-08"
  },
  {
    "customer_id": 25,
    "customer_name": "London Bridge Tech",
    "email": "procurement@londontech.co.uk",
    "region": "Europe",
    "country": "United Kingdom",
    "city": "London",
    "customer_segment": "Enterprise",
    "join_date": "2022-07-15"
  }
],
  orders: [
  {
    "order_id": 1001,
    "customer_id": 1,
    "order_date": "2026-01-15",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1002,
    "customer_id": 2,
    "order_date": "2026-01-18",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1003,
    "customer_id": 3,
    "order_date": "2026-02-05",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.1
  },
  {
    "order_id": 1004,
    "customer_id": 4,
    "order_date": "2026-02-12",
    "status": "Refunded",
    "shipping_mode": "Next Day",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1005,
    "customer_id": 5,
    "order_date": "2026-02-22",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1006,
    "customer_id": 6,
    "order_date": "2026-03-02",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1007,
    "customer_id": 7,
    "order_date": "2026-03-14",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1008,
    "customer_id": 8,
    "order_date": "2026-03-25",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "PayPal",
    "discount_applied": 0.1
  },
  {
    "order_id": 1009,
    "customer_id": 1,
    "order_date": "2026-03-29",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1010,
    "customer_id": 2,
    "order_date": "2026-03-31",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1011,
    "customer_id": 13,
    "order_date": "2025-07-01",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1012,
    "customer_id": 5,
    "order_date": "2025-07-04",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1013,
    "customer_id": 22,
    "order_date": "2025-07-07",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1014,
    "customer_id": 14,
    "order_date": "2025-07-10",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1015,
    "customer_id": 6,
    "order_date": "2025-07-13",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1016,
    "customer_id": 23,
    "order_date": "2025-07-16",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.15
  },
  {
    "order_id": 1017,
    "customer_id": 15,
    "order_date": "2025-07-19",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.1
  },
  {
    "order_id": 1018,
    "customer_id": 7,
    "order_date": "2025-07-22",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1019,
    "customer_id": 24,
    "order_date": "2025-07-25",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1020,
    "customer_id": 16,
    "order_date": "2025-07-28",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1021,
    "customer_id": 8,
    "order_date": "2025-07-31",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1022,
    "customer_id": 25,
    "order_date": "2025-08-03",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1023,
    "customer_id": 17,
    "order_date": "2025-08-06",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.15
  },
  {
    "order_id": 1024,
    "customer_id": 9,
    "order_date": "2025-08-09",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.1
  },
  {
    "order_id": 1025,
    "customer_id": 1,
    "order_date": "2025-08-12",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.05
  },
  {
    "order_id": 1026,
    "customer_id": 18,
    "order_date": "2025-08-15",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1027,
    "customer_id": 10,
    "order_date": "2025-08-18",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1028,
    "customer_id": 2,
    "order_date": "2025-08-21",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1029,
    "customer_id": 19,
    "order_date": "2025-08-25",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1030,
    "customer_id": 11,
    "order_date": "2025-08-28",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.15
  },
  {
    "order_id": 1031,
    "customer_id": 3,
    "order_date": "2025-08-31",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.1
  },
  {
    "order_id": 1032,
    "customer_id": 20,
    "order_date": "2025-09-03",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1033,
    "customer_id": 12,
    "order_date": "2025-09-06",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.05
  },
  {
    "order_id": 1034,
    "customer_id": 4,
    "order_date": "2025-09-09",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1035,
    "customer_id": 21,
    "order_date": "2025-09-12",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1036,
    "customer_id": 13,
    "order_date": "2025-09-15",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1037,
    "customer_id": 5,
    "order_date": "2025-09-18",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.15
  },
  {
    "order_id": 1038,
    "customer_id": 22,
    "order_date": "2025-09-21",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.1
  },
  {
    "order_id": 1039,
    "customer_id": 14,
    "order_date": "2025-09-24",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1040,
    "customer_id": 6,
    "order_date": "2025-09-27",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1041,
    "customer_id": 23,
    "order_date": "2025-09-30",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1042,
    "customer_id": 15,
    "order_date": "2025-10-03",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1043,
    "customer_id": 7,
    "order_date": "2025-10-06",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1044,
    "customer_id": 24,
    "order_date": "2025-10-09",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.15
  },
  {
    "order_id": 1045,
    "customer_id": 16,
    "order_date": "2025-10-12",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.1
  },
  {
    "order_id": 1046,
    "customer_id": 8,
    "order_date": "2025-10-15",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1047,
    "customer_id": 25,
    "order_date": "2025-10-19",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1048,
    "customer_id": 17,
    "order_date": "2025-10-22",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1049,
    "customer_id": 9,
    "order_date": "2025-10-25",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1050,
    "customer_id": 1,
    "order_date": "2025-10-28",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1051,
    "customer_id": 18,
    "order_date": "2025-10-31",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.15
  },
  {
    "order_id": 1052,
    "customer_id": 10,
    "order_date": "2025-11-03",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.1
  },
  {
    "order_id": 1053,
    "customer_id": 2,
    "order_date": "2025-11-06",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.05
  },
  {
    "order_id": 1054,
    "customer_id": 19,
    "order_date": "2025-11-09",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1055,
    "customer_id": 11,
    "order_date": "2025-11-12",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1056,
    "customer_id": 3,
    "order_date": "2025-11-15",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1057,
    "customer_id": 20,
    "order_date": "2025-11-18",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1058,
    "customer_id": 12,
    "order_date": "2025-11-21",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.15
  },
  {
    "order_id": 1059,
    "customer_id": 4,
    "order_date": "2025-11-24",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.1
  },
  {
    "order_id": 1060,
    "customer_id": 21,
    "order_date": "2025-11-27",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1061,
    "customer_id": 13,
    "order_date": "2025-11-30",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.05
  },
  {
    "order_id": 1062,
    "customer_id": 5,
    "order_date": "2025-12-03",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1063,
    "customer_id": 22,
    "order_date": "2025-12-06",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1064,
    "customer_id": 14,
    "order_date": "2025-12-09",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1065,
    "customer_id": 6,
    "order_date": "2025-12-13",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.15
  },
  {
    "order_id": 1066,
    "customer_id": 23,
    "order_date": "2025-12-16",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.1
  },
  {
    "order_id": 1067,
    "customer_id": 15,
    "order_date": "2025-12-19",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1068,
    "customer_id": 7,
    "order_date": "2025-12-22",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1069,
    "customer_id": 24,
    "order_date": "2025-12-25",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1070,
    "customer_id": 16,
    "order_date": "2025-12-28",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1071,
    "customer_id": 8,
    "order_date": "2025-12-31",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1072,
    "customer_id": 25,
    "order_date": "2026-01-03",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.15
  },
  {
    "order_id": 1073,
    "customer_id": 17,
    "order_date": "2026-01-06",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.1
  },
  {
    "order_id": 1074,
    "customer_id": 9,
    "order_date": "2026-01-09",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1075,
    "customer_id": 1,
    "order_date": "2026-01-12",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1076,
    "customer_id": 18,
    "order_date": "2026-01-15",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1077,
    "customer_id": 10,
    "order_date": "2026-01-18",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1078,
    "customer_id": 2,
    "order_date": "2026-01-21",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1079,
    "customer_id": 19,
    "order_date": "2026-01-24",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.15
  },
  {
    "order_id": 1080,
    "customer_id": 11,
    "order_date": "2026-01-27",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.1
  },
  {
    "order_id": 1081,
    "customer_id": 3,
    "order_date": "2026-01-30",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.05
  },
  {
    "order_id": 1082,
    "customer_id": 20,
    "order_date": "2026-02-02",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.05
  },
  {
    "order_id": 1083,
    "customer_id": 12,
    "order_date": "2026-02-06",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1084,
    "customer_id": 4,
    "order_date": "2026-02-09",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1085,
    "customer_id": 21,
    "order_date": "2026-02-12",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1086,
    "customer_id": 13,
    "order_date": "2026-02-15",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.15
  },
  {
    "order_id": 1087,
    "customer_id": 5,
    "order_date": "2026-02-18",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.1
  },
  {
    "order_id": 1088,
    "customer_id": 22,
    "order_date": "2026-02-21",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1089,
    "customer_id": 14,
    "order_date": "2026-02-24",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.05
  },
  {
    "order_id": 1090,
    "customer_id": 6,
    "order_date": "2026-02-27",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1091,
    "customer_id": 23,
    "order_date": "2026-03-02",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1092,
    "customer_id": 15,
    "order_date": "2026-03-05",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0
  },
  {
    "order_id": 1093,
    "customer_id": 7,
    "order_date": "2026-03-08",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0.15
  },
  {
    "order_id": 1094,
    "customer_id": 24,
    "order_date": "2026-03-11",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0.1
  },
  {
    "order_id": 1095,
    "customer_id": 16,
    "order_date": "2026-03-14",
    "status": "Refunded",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0.05
  },
  {
    "order_id": 1096,
    "customer_id": 8,
    "order_date": "2026-03-17",
    "status": "Completed",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.05
  },
  {
    "order_id": 1097,
    "customer_id": 25,
    "order_date": "2026-03-20",
    "status": "Completed",
    "shipping_mode": "Store Pickup",
    "payment_method": "Purchase Order",
    "discount_applied": 0
  },
  {
    "order_id": 1098,
    "customer_id": 17,
    "order_date": "2026-03-23",
    "status": "Completed",
    "shipping_mode": "Next Day",
    "payment_method": "PayPal",
    "discount_applied": 0
  },
  {
    "order_id": 1099,
    "customer_id": 9,
    "order_date": "2026-03-26",
    "status": "Completed",
    "shipping_mode": "Express",
    "payment_method": "Bank Transfer",
    "discount_applied": 0
  },
  {
    "order_id": 1100,
    "customer_id": 1,
    "order_date": "2026-03-30",
    "status": "Pending",
    "shipping_mode": "Standard",
    "payment_method": "Credit Card",
    "discount_applied": 0.15
  }
],
  order_details: [
  {
    "order_id": 1001,
    "product_id": 101,
    "quantity": 5,
    "unit_price": 999,
    "discount_amount": 249.75
  },
  {
    "order_id": 1001,
    "product_id": 104,
    "quantity": 10,
    "unit_price": 99,
    "discount_amount": 49.5
  },
  {
    "order_id": 1002,
    "product_id": 102,
    "quantity": 2,
    "unit_price": 1099,
    "discount_amount": 0
  },
  {
    "order_id": 1002,
    "product_id": 103,
    "quantity": 4,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1003,
    "product_id": 105,
    "quantity": 8,
    "unit_price": 449,
    "discount_amount": 359.2
  },
  {
    "order_id": 1004,
    "product_id": 106,
    "quantity": 3,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1005,
    "product_id": 101,
    "quantity": 8,
    "unit_price": 999,
    "discount_amount": 0
  },
  {
    "order_id": 1005,
    "product_id": 110,
    "quantity": 15,
    "unit_price": 159,
    "discount_amount": 0
  },
  {
    "order_id": 1006,
    "product_id": 109,
    "quantity": 6,
    "unit_price": 429,
    "discount_amount": 128.7
  },
  {
    "order_id": 1007,
    "product_id": 102,
    "quantity": 4,
    "unit_price": 1099,
    "discount_amount": 0
  },
  {
    "order_id": 1007,
    "product_id": 107,
    "quantity": 12,
    "unit_price": 79,
    "discount_amount": 0
  },
  {
    "order_id": 1008,
    "product_id": 108,
    "quantity": 5,
    "unit_price": 149,
    "discount_amount": 74.5
  },
  {
    "order_id": 1009,
    "product_id": 101,
    "quantity": 3,
    "unit_price": 999,
    "discount_amount": 0
  },
  {
    "order_id": 1010,
    "product_id": 103,
    "quantity": 6,
    "unit_price": 349,
    "discount_amount": 104.7
  },
  {
    "order_id": 1011,
    "product_id": 138,
    "quantity": 4,
    "unit_price": 399,
    "discount_amount": 79.8
  },
  {
    "order_id": 1012,
    "product_id": 105,
    "quantity": 7,
    "unit_price": 449,
    "discount_amount": 157.15
  },
  {
    "order_id": 1012,
    "product_id": 118,
    "quantity": 11,
    "unit_price": 449,
    "discount_amount": 246.95
  },
  {
    "order_id": 1012,
    "product_id": 131,
    "quantity": 15,
    "unit_price": 399,
    "discount_amount": 299.25
  },
  {
    "order_id": 1013,
    "product_id": 112,
    "quantity": 10,
    "unit_price": 749,
    "discount_amount": 0
  },
  {
    "order_id": 1013,
    "product_id": 125,
    "quantity": 14,
    "unit_price": 229,
    "discount_amount": 0
  },
  {
    "order_id": 1014,
    "product_id": 119,
    "quantity": 13,
    "unit_price": 89,
    "discount_amount": 0
  },
  {
    "order_id": 1015,
    "product_id": 126,
    "quantity": 1,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1015,
    "product_id": 139,
    "quantity": 5,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1015,
    "product_id": 112,
    "quantity": 9,
    "unit_price": 749,
    "discount_amount": 0
  },
  {
    "order_id": 1016,
    "product_id": 133,
    "quantity": 4,
    "unit_price": 149,
    "discount_amount": 89.4
  },
  {
    "order_id": 1016,
    "product_id": 106,
    "quantity": 8,
    "unit_price": 799,
    "discount_amount": 958.8
  },
  {
    "order_id": 1017,
    "product_id": 140,
    "quantity": 7,
    "unit_price": 299,
    "discount_amount": 209.3
  },
  {
    "order_id": 1018,
    "product_id": 107,
    "quantity": 10,
    "unit_price": 79,
    "discount_amount": 39.5
  },
  {
    "order_id": 1018,
    "product_id": 120,
    "quantity": 14,
    "unit_price": 399,
    "discount_amount": 279.3
  },
  {
    "order_id": 1018,
    "product_id": 133,
    "quantity": 3,
    "unit_price": 149,
    "discount_amount": 22.35
  },
  {
    "order_id": 1019,
    "product_id": 114,
    "quantity": 13,
    "unit_price": 1349,
    "discount_amount": 876.85
  },
  {
    "order_id": 1019,
    "product_id": 127,
    "quantity": 2,
    "unit_price": 349,
    "discount_amount": 34.9
  },
  {
    "order_id": 1020,
    "product_id": 121,
    "quantity": 1,
    "unit_price": 69,
    "discount_amount": 0
  },
  {
    "order_id": 1021,
    "product_id": 128,
    "quantity": 4,
    "unit_price": 189,
    "discount_amount": 0
  },
  {
    "order_id": 1021,
    "product_id": 101,
    "quantity": 8,
    "unit_price": 999,
    "discount_amount": 0
  },
  {
    "order_id": 1021,
    "product_id": 114,
    "quantity": 12,
    "unit_price": 1349,
    "discount_amount": 0
  },
  {
    "order_id": 1022,
    "product_id": 135,
    "quantity": 7,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1022,
    "product_id": 108,
    "quantity": 11,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1023,
    "product_id": 102,
    "quantity": 10,
    "unit_price": 1099,
    "discount_amount": 1648.5
  },
  {
    "order_id": 1024,
    "product_id": 109,
    "quantity": 13,
    "unit_price": 429,
    "discount_amount": 557.7
  },
  {
    "order_id": 1024,
    "product_id": 122,
    "quantity": 2,
    "unit_price": 55,
    "discount_amount": 11
  },
  {
    "order_id": 1024,
    "product_id": 135,
    "quantity": 6,
    "unit_price": 349,
    "discount_amount": 209.4
  },
  {
    "order_id": 1025,
    "product_id": 116,
    "quantity": 1,
    "unit_price": 179,
    "discount_amount": 8.95
  },
  {
    "order_id": 1025,
    "product_id": 129,
    "quantity": 5,
    "unit_price": 179,
    "discount_amount": 44.75
  },
  {
    "order_id": 1026,
    "product_id": 123,
    "quantity": 4,
    "unit_price": 49,
    "discount_amount": 9.8
  },
  {
    "order_id": 1027,
    "product_id": 130,
    "quantity": 7,
    "unit_price": 39,
    "discount_amount": 0
  },
  {
    "order_id": 1027,
    "product_id": 103,
    "quantity": 11,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1027,
    "product_id": 116,
    "quantity": 15,
    "unit_price": 179,
    "discount_amount": 0
  },
  {
    "order_id": 1028,
    "product_id": 137,
    "quantity": 10,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1028,
    "product_id": 110,
    "quantity": 14,
    "unit_price": 159,
    "discount_amount": 0
  },
  {
    "order_id": 1029,
    "product_id": 104,
    "quantity": 13,
    "unit_price": 99,
    "discount_amount": 0
  },
  {
    "order_id": 1030,
    "product_id": 111,
    "quantity": 1,
    "unit_price": 899,
    "discount_amount": 134.85
  },
  {
    "order_id": 1030,
    "product_id": 124,
    "quantity": 5,
    "unit_price": 49,
    "discount_amount": 36.75
  },
  {
    "order_id": 1030,
    "product_id": 137,
    "quantity": 9,
    "unit_price": 299,
    "discount_amount": 403.65
  },
  {
    "order_id": 1031,
    "product_id": 118,
    "quantity": 4,
    "unit_price": 449,
    "discount_amount": 179.6
  },
  {
    "order_id": 1031,
    "product_id": 131,
    "quantity": 8,
    "unit_price": 399,
    "discount_amount": 319.2
  },
  {
    "order_id": 1032,
    "product_id": 125,
    "quantity": 7,
    "unit_price": 229,
    "discount_amount": 80.15
  },
  {
    "order_id": 1033,
    "product_id": 132,
    "quantity": 10,
    "unit_price": 759,
    "discount_amount": 379.5
  },
  {
    "order_id": 1033,
    "product_id": 105,
    "quantity": 14,
    "unit_price": 449,
    "discount_amount": 314.3
  },
  {
    "order_id": 1033,
    "product_id": 118,
    "quantity": 3,
    "unit_price": 449,
    "discount_amount": 67.35
  },
  {
    "order_id": 1034,
    "product_id": 139,
    "quantity": 13,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1034,
    "product_id": 112,
    "quantity": 2,
    "unit_price": 749,
    "discount_amount": 0
  },
  {
    "order_id": 1035,
    "product_id": 106,
    "quantity": 1,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1036,
    "product_id": 113,
    "quantity": 4,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1036,
    "product_id": 126,
    "quantity": 8,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1036,
    "product_id": 139,
    "quantity": 12,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1037,
    "product_id": 120,
    "quantity": 7,
    "unit_price": 399,
    "discount_amount": 418.95
  },
  {
    "order_id": 1037,
    "product_id": 133,
    "quantity": 11,
    "unit_price": 149,
    "discount_amount": 245.85
  },
  {
    "order_id": 1038,
    "product_id": 127,
    "quantity": 10,
    "unit_price": 349,
    "discount_amount": 349
  },
  {
    "order_id": 1039,
    "product_id": 134,
    "quantity": 13,
    "unit_price": 129,
    "discount_amount": 83.85
  },
  {
    "order_id": 1039,
    "product_id": 107,
    "quantity": 2,
    "unit_price": 79,
    "discount_amount": 7.9
  },
  {
    "order_id": 1039,
    "product_id": 120,
    "quantity": 6,
    "unit_price": 399,
    "discount_amount": 119.7
  },
  {
    "order_id": 1040,
    "product_id": 101,
    "quantity": 1,
    "unit_price": 999,
    "discount_amount": 49.95
  },
  {
    "order_id": 1040,
    "product_id": 114,
    "quantity": 5,
    "unit_price": 1349,
    "discount_amount": 337.25
  },
  {
    "order_id": 1041,
    "product_id": 108,
    "quantity": 4,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1042,
    "product_id": 115,
    "quantity": 7,
    "unit_price": 599,
    "discount_amount": 0
  },
  {
    "order_id": 1042,
    "product_id": 128,
    "quantity": 11,
    "unit_price": 189,
    "discount_amount": 0
  },
  {
    "order_id": 1042,
    "product_id": 101,
    "quantity": 15,
    "unit_price": 999,
    "discount_amount": 0
  },
  {
    "order_id": 1043,
    "product_id": 122,
    "quantity": 10,
    "unit_price": 55,
    "discount_amount": 0
  },
  {
    "order_id": 1043,
    "product_id": 135,
    "quantity": 14,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1044,
    "product_id": 129,
    "quantity": 13,
    "unit_price": 179,
    "discount_amount": 349.05
  },
  {
    "order_id": 1045,
    "product_id": 136,
    "quantity": 1,
    "unit_price": 179,
    "discount_amount": 17.9
  },
  {
    "order_id": 1045,
    "product_id": 109,
    "quantity": 5,
    "unit_price": 429,
    "discount_amount": 214.5
  },
  {
    "order_id": 1045,
    "product_id": 122,
    "quantity": 9,
    "unit_price": 55,
    "discount_amount": 49.5
  },
  {
    "order_id": 1046,
    "product_id": 103,
    "quantity": 4,
    "unit_price": 349,
    "discount_amount": 69.8
  },
  {
    "order_id": 1046,
    "product_id": 116,
    "quantity": 8,
    "unit_price": 179,
    "discount_amount": 71.6
  },
  {
    "order_id": 1047,
    "product_id": 110,
    "quantity": 7,
    "unit_price": 159,
    "discount_amount": 55.65
  },
  {
    "order_id": 1048,
    "product_id": 117,
    "quantity": 10,
    "unit_price": 249,
    "discount_amount": 0
  },
  {
    "order_id": 1048,
    "product_id": 130,
    "quantity": 14,
    "unit_price": 39,
    "discount_amount": 0
  },
  {
    "order_id": 1048,
    "product_id": 103,
    "quantity": 3,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1049,
    "product_id": 124,
    "quantity": 13,
    "unit_price": 49,
    "discount_amount": 0
  },
  {
    "order_id": 1049,
    "product_id": 137,
    "quantity": 2,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1050,
    "product_id": 131,
    "quantity": 1,
    "unit_price": 399,
    "discount_amount": 0
  },
  {
    "order_id": 1051,
    "product_id": 138,
    "quantity": 4,
    "unit_price": 399,
    "discount_amount": 239.4
  },
  {
    "order_id": 1051,
    "product_id": 111,
    "quantity": 8,
    "unit_price": 899,
    "discount_amount": 1078.8
  },
  {
    "order_id": 1051,
    "product_id": 124,
    "quantity": 12,
    "unit_price": 49,
    "discount_amount": 88.2
  },
  {
    "order_id": 1052,
    "product_id": 105,
    "quantity": 7,
    "unit_price": 449,
    "discount_amount": 314.3
  },
  {
    "order_id": 1052,
    "product_id": 118,
    "quantity": 11,
    "unit_price": 449,
    "discount_amount": 493.9
  },
  {
    "order_id": 1053,
    "product_id": 112,
    "quantity": 10,
    "unit_price": 749,
    "discount_amount": 374.5
  },
  {
    "order_id": 1054,
    "product_id": 119,
    "quantity": 13,
    "unit_price": 89,
    "discount_amount": 57.85
  },
  {
    "order_id": 1054,
    "product_id": 132,
    "quantity": 2,
    "unit_price": 759,
    "discount_amount": 75.9
  },
  {
    "order_id": 1054,
    "product_id": 105,
    "quantity": 6,
    "unit_price": 449,
    "discount_amount": 134.7
  },
  {
    "order_id": 1055,
    "product_id": 126,
    "quantity": 1,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1055,
    "product_id": 139,
    "quantity": 5,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1056,
    "product_id": 133,
    "quantity": 4,
    "unit_price": 149,
    "discount_amount": 0
  },
  {
    "order_id": 1057,
    "product_id": 140,
    "quantity": 7,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1057,
    "product_id": 113,
    "quantity": 11,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1057,
    "product_id": 126,
    "quantity": 15,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1058,
    "product_id": 107,
    "quantity": 10,
    "unit_price": 79,
    "discount_amount": 118.5
  },
  {
    "order_id": 1058,
    "product_id": 120,
    "quantity": 14,
    "unit_price": 399,
    "discount_amount": 837.9
  },
  {
    "order_id": 1059,
    "product_id": 114,
    "quantity": 13,
    "unit_price": 1349,
    "discount_amount": 1753.7
  },
  {
    "order_id": 1060,
    "product_id": 121,
    "quantity": 1,
    "unit_price": 69,
    "discount_amount": 3.45
  },
  {
    "order_id": 1060,
    "product_id": 134,
    "quantity": 5,
    "unit_price": 129,
    "discount_amount": 32.25
  },
  {
    "order_id": 1060,
    "product_id": 107,
    "quantity": 9,
    "unit_price": 79,
    "discount_amount": 35.55
  },
  {
    "order_id": 1061,
    "product_id": 128,
    "quantity": 4,
    "unit_price": 189,
    "discount_amount": 37.8
  },
  {
    "order_id": 1061,
    "product_id": 101,
    "quantity": 8,
    "unit_price": 999,
    "discount_amount": 399.6
  },
  {
    "order_id": 1062,
    "product_id": 135,
    "quantity": 7,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1063,
    "product_id": 102,
    "quantity": 10,
    "unit_price": 1099,
    "discount_amount": 0
  },
  {
    "order_id": 1063,
    "product_id": 115,
    "quantity": 14,
    "unit_price": 599,
    "discount_amount": 0
  },
  {
    "order_id": 1063,
    "product_id": 128,
    "quantity": 3,
    "unit_price": 189,
    "discount_amount": 0
  },
  {
    "order_id": 1064,
    "product_id": 109,
    "quantity": 13,
    "unit_price": 429,
    "discount_amount": 0
  },
  {
    "order_id": 1064,
    "product_id": 122,
    "quantity": 2,
    "unit_price": 55,
    "discount_amount": 0
  },
  {
    "order_id": 1065,
    "product_id": 116,
    "quantity": 1,
    "unit_price": 179,
    "discount_amount": 26.85
  },
  {
    "order_id": 1066,
    "product_id": 123,
    "quantity": 4,
    "unit_price": 49,
    "discount_amount": 19.6
  },
  {
    "order_id": 1066,
    "product_id": 136,
    "quantity": 8,
    "unit_price": 179,
    "discount_amount": 143.2
  },
  {
    "order_id": 1066,
    "product_id": 109,
    "quantity": 12,
    "unit_price": 429,
    "discount_amount": 514.8
  },
  {
    "order_id": 1067,
    "product_id": 130,
    "quantity": 7,
    "unit_price": 39,
    "discount_amount": 13.65
  },
  {
    "order_id": 1067,
    "product_id": 103,
    "quantity": 11,
    "unit_price": 349,
    "discount_amount": 191.95
  },
  {
    "order_id": 1068,
    "product_id": 137,
    "quantity": 10,
    "unit_price": 299,
    "discount_amount": 149.5
  },
  {
    "order_id": 1069,
    "product_id": 104,
    "quantity": 13,
    "unit_price": 99,
    "discount_amount": 0
  },
  {
    "order_id": 1069,
    "product_id": 117,
    "quantity": 2,
    "unit_price": 249,
    "discount_amount": 0
  },
  {
    "order_id": 1069,
    "product_id": 130,
    "quantity": 6,
    "unit_price": 39,
    "discount_amount": 0
  },
  {
    "order_id": 1070,
    "product_id": 111,
    "quantity": 1,
    "unit_price": 899,
    "discount_amount": 0
  },
  {
    "order_id": 1070,
    "product_id": 124,
    "quantity": 5,
    "unit_price": 49,
    "discount_amount": 0
  },
  {
    "order_id": 1071,
    "product_id": 118,
    "quantity": 4,
    "unit_price": 449,
    "discount_amount": 0
  },
  {
    "order_id": 1072,
    "product_id": 125,
    "quantity": 7,
    "unit_price": 229,
    "discount_amount": 240.45
  },
  {
    "order_id": 1072,
    "product_id": 138,
    "quantity": 11,
    "unit_price": 399,
    "discount_amount": 658.35
  },
  {
    "order_id": 1072,
    "product_id": 111,
    "quantity": 15,
    "unit_price": 899,
    "discount_amount": 2022.75
  },
  {
    "order_id": 1073,
    "product_id": 132,
    "quantity": 10,
    "unit_price": 759,
    "discount_amount": 759
  },
  {
    "order_id": 1073,
    "product_id": 105,
    "quantity": 14,
    "unit_price": 449,
    "discount_amount": 628.6
  },
  {
    "order_id": 1074,
    "product_id": 139,
    "quantity": 13,
    "unit_price": 149,
    "discount_amount": 96.85
  },
  {
    "order_id": 1075,
    "product_id": 106,
    "quantity": 1,
    "unit_price": 799,
    "discount_amount": 39.95
  },
  {
    "order_id": 1075,
    "product_id": 119,
    "quantity": 5,
    "unit_price": 89,
    "discount_amount": 22.25
  },
  {
    "order_id": 1075,
    "product_id": 132,
    "quantity": 9,
    "unit_price": 759,
    "discount_amount": 341.55
  },
  {
    "order_id": 1076,
    "product_id": 113,
    "quantity": 4,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1076,
    "product_id": 126,
    "quantity": 8,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1077,
    "product_id": 120,
    "quantity": 7,
    "unit_price": 399,
    "discount_amount": 0
  },
  {
    "order_id": 1078,
    "product_id": 127,
    "quantity": 10,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1078,
    "product_id": 140,
    "quantity": 14,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1078,
    "product_id": 113,
    "quantity": 3,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1079,
    "product_id": 134,
    "quantity": 13,
    "unit_price": 129,
    "discount_amount": 251.55
  },
  {
    "order_id": 1079,
    "product_id": 107,
    "quantity": 2,
    "unit_price": 79,
    "discount_amount": 23.7
  },
  {
    "order_id": 1080,
    "product_id": 101,
    "quantity": 1,
    "unit_price": 999,
    "discount_amount": 99.9
  },
  {
    "order_id": 1081,
    "product_id": 108,
    "quantity": 4,
    "unit_price": 149,
    "discount_amount": 29.8
  },
  {
    "order_id": 1081,
    "product_id": 121,
    "quantity": 8,
    "unit_price": 69,
    "discount_amount": 27.6
  },
  {
    "order_id": 1081,
    "product_id": 134,
    "quantity": 12,
    "unit_price": 129,
    "discount_amount": 77.4
  },
  {
    "order_id": 1082,
    "product_id": 115,
    "quantity": 7,
    "unit_price": 599,
    "discount_amount": 209.65
  },
  {
    "order_id": 1082,
    "product_id": 128,
    "quantity": 11,
    "unit_price": 189,
    "discount_amount": 103.95
  },
  {
    "order_id": 1083,
    "product_id": 122,
    "quantity": 10,
    "unit_price": 55,
    "discount_amount": 0
  },
  {
    "order_id": 1084,
    "product_id": 129,
    "quantity": 13,
    "unit_price": 179,
    "discount_amount": 0
  },
  {
    "order_id": 1084,
    "product_id": 102,
    "quantity": 2,
    "unit_price": 1099,
    "discount_amount": 0
  },
  {
    "order_id": 1084,
    "product_id": 115,
    "quantity": 6,
    "unit_price": 599,
    "discount_amount": 0
  },
  {
    "order_id": 1085,
    "product_id": 136,
    "quantity": 1,
    "unit_price": 179,
    "discount_amount": 0
  },
  {
    "order_id": 1085,
    "product_id": 109,
    "quantity": 5,
    "unit_price": 429,
    "discount_amount": 0
  },
  {
    "order_id": 1086,
    "product_id": 103,
    "quantity": 4,
    "unit_price": 349,
    "discount_amount": 209.4
  },
  {
    "order_id": 1087,
    "product_id": 110,
    "quantity": 7,
    "unit_price": 159,
    "discount_amount": 111.3
  },
  {
    "order_id": 1087,
    "product_id": 123,
    "quantity": 11,
    "unit_price": 49,
    "discount_amount": 53.9
  },
  {
    "order_id": 1087,
    "product_id": 136,
    "quantity": 15,
    "unit_price": 179,
    "discount_amount": 268.5
  },
  {
    "order_id": 1088,
    "product_id": 117,
    "quantity": 10,
    "unit_price": 249,
    "discount_amount": 124.5
  },
  {
    "order_id": 1088,
    "product_id": 130,
    "quantity": 14,
    "unit_price": 39,
    "discount_amount": 27.3
  },
  {
    "order_id": 1089,
    "product_id": 124,
    "quantity": 13,
    "unit_price": 49,
    "discount_amount": 31.85
  },
  {
    "order_id": 1090,
    "product_id": 131,
    "quantity": 1,
    "unit_price": 399,
    "discount_amount": 0
  },
  {
    "order_id": 1090,
    "product_id": 104,
    "quantity": 5,
    "unit_price": 99,
    "discount_amount": 0
  },
  {
    "order_id": 1090,
    "product_id": 117,
    "quantity": 9,
    "unit_price": 249,
    "discount_amount": 0
  },
  {
    "order_id": 1091,
    "product_id": 138,
    "quantity": 4,
    "unit_price": 399,
    "discount_amount": 0
  },
  {
    "order_id": 1091,
    "product_id": 111,
    "quantity": 8,
    "unit_price": 899,
    "discount_amount": 0
  },
  {
    "order_id": 1092,
    "product_id": 105,
    "quantity": 7,
    "unit_price": 449,
    "discount_amount": 0
  },
  {
    "order_id": 1093,
    "product_id": 112,
    "quantity": 10,
    "unit_price": 749,
    "discount_amount": 1123.5
  },
  {
    "order_id": 1093,
    "product_id": 125,
    "quantity": 14,
    "unit_price": 229,
    "discount_amount": 480.9
  },
  {
    "order_id": 1093,
    "product_id": 138,
    "quantity": 3,
    "unit_price": 399,
    "discount_amount": 179.55
  },
  {
    "order_id": 1094,
    "product_id": 119,
    "quantity": 13,
    "unit_price": 89,
    "discount_amount": 115.7
  },
  {
    "order_id": 1094,
    "product_id": 132,
    "quantity": 2,
    "unit_price": 759,
    "discount_amount": 151.8
  },
  {
    "order_id": 1095,
    "product_id": 126,
    "quantity": 1,
    "unit_price": 299,
    "discount_amount": 14.95
  },
  {
    "order_id": 1096,
    "product_id": 133,
    "quantity": 4,
    "unit_price": 149,
    "discount_amount": 29.8
  },
  {
    "order_id": 1096,
    "product_id": 106,
    "quantity": 8,
    "unit_price": 799,
    "discount_amount": 319.6
  },
  {
    "order_id": 1096,
    "product_id": 119,
    "quantity": 12,
    "unit_price": 89,
    "discount_amount": 53.4
  },
  {
    "order_id": 1097,
    "product_id": 140,
    "quantity": 7,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1097,
    "product_id": 113,
    "quantity": 11,
    "unit_price": 799,
    "discount_amount": 0
  },
  {
    "order_id": 1098,
    "product_id": 107,
    "quantity": 10,
    "unit_price": 79,
    "discount_amount": 0
  },
  {
    "order_id": 1099,
    "product_id": 114,
    "quantity": 13,
    "unit_price": 1349,
    "discount_amount": 0
  },
  {
    "order_id": 1099,
    "product_id": 127,
    "quantity": 2,
    "unit_price": 349,
    "discount_amount": 0
  },
  {
    "order_id": 1099,
    "product_id": 140,
    "quantity": 6,
    "unit_price": 299,
    "discount_amount": 0
  },
  {
    "order_id": 1100,
    "product_id": 121,
    "quantity": 1,
    "unit_price": 69,
    "discount_amount": 10.35
  },
  {
    "order_id": 1100,
    "product_id": 134,
    "quantity": 5,
    "unit_price": 129,
    "discount_amount": 96.75
  }
]
};

// 2. Data Dictionary for Schema view
export const dataDictionary = {
  products: {
    description: "Inventory records containing available tech hardware, brands, SKUs, pricing, product ratings, and stock status.",
    columns: [
      { name: "product_id", type: "INT", desc: "Unique identifier for the product (Primary Key)." },
      { name: "product_name", type: "VARCHAR(100)", desc: "Commercial name of the hardware model." },
      { name: "category", type: "VARCHAR(50)", desc: "Product division (Electronics, Audio, Accessories, Networking, Storage)." },
      { name: "price", type: "DECIMAL(10,2)", desc: "Retail price per item in USD." },
      { name: "brand", type: "VARCHAR(50)", desc: "Manufacturer brand of the hardware." },
      { name: "sku", type: "VARCHAR(20)", desc: "Stock Keeping Unit unique barcode identifier." },
      { name: "rating", type: "DECIMAL(3,2)", desc: "Average user review rating (0.0 to 5.0)." },
      { name: "stock_quantity", type: "INT", desc: "Number of units currently in stock." }
    ]
  },
  customers: {
    description: "Corporate accounts and client demographic segments, locations, and join periods.",
    columns: [
      { name: "customer_id", type: "INT", desc: "Unique key for client profile (Primary Key)." },
      { name: "customer_name", type: "VARCHAR(100)", desc: "Corporate client or store franchise name." },
      { name: "email", type: "VARCHAR(100)", desc: "Primary contact address for billing." },
      { name: "region", type: "VARCHAR(50)", desc: "Geographic sales channel (North America, Europe, Asia-Pacific, Latin America, Middle East & Africa)." },
      { name: "country", type: "VARCHAR(50)", desc: "Country of residence/incorporation." },
      { name: "city", type: "VARCHAR(50)", desc: "City of operation." },
      { name: "customer_segment", type: "VARCHAR(20)", desc: "Customer classification (Corporate, Enterprise, SMB, Consumer)." },
      { name: "join_date", type: "DATE", desc: "Date when customer signed up with the platform (YYYY-MM-DD)." }
    ]
  },
  orders: {
    description: "Corporate purchase order header records with tracking details and payments.",
    columns: [
      { name: "order_id", type: "INT", desc: "Unique purchase order number (Primary Key)." },
      { name: "customer_id", type: "INT", desc: "Client foreign key mapping back to customers." },
      { name: "order_date", type: "DATE", desc: "Order date (YYYY-MM-DD)." },
      { name: "status", type: "VARCHAR(20)", desc: "Execution status (Completed, Pending, Refunded)." },
      { name: "shipping_mode", type: "VARCHAR(20)", desc: "Shipping delivery tier (Standard, Express, Next Day, Store Pickup)." },
      { name: "payment_method", type: "VARCHAR(20)", desc: "Client payment order mode (Credit Card, Bank Transfer, PayPal, Purchase Order)." },
      { name: "discount_applied", type: "DECIMAL(3,2)", desc: "Percentage discount applied to order header (0.00 to 0.15)." }
    ]
  },
  order_details: {
    description: "Line items detailing products bought, quantity, active prices, and discount amounts.",
    columns: [
      { name: "order_id", type: "INT", desc: "Order ticket number (Composite Primary Key / FK)." },
      { name: "product_id", type: "INT", desc: "Product serial code (Composite Primary Key / FK)." },
      { name: "quantity", type: "INT", desc: "Volume purchased in this line item." },
      { name: "unit_price", type: "DECIMAL(10,2)", desc: "Unit price of item at time of order." },
      { name: "discount_amount", type: "DECIMAL(10,2)", desc: "Monetary discount amount applied on this line item (USD)." }
    ]
  }
};

// 3. Denormalized Database Master Table for quick analytical query emulation.
// This supports complex queries by flattened queries.
const getMasterTable = () => {
  const master = [];
  tables.order_details.forEach(item => {
    const order = tables.orders.find(o => o.order_id === item.order_id);
    const prod = tables.products.find(p => p.product_id === item.product_id);
    if (!order || !prod) return;
    const cust = tables.customers.find(c => c.customer_id === order.customer_id);
    if (!cust) return;

    master.push({
      order_id: item.order_id,
      customer_id: order.customer_id,
      customer_name: cust.customer_name,
      email: cust.email,
      region: cust.region,
      order_date: order.order_date,
      status: order.status,
      product_id: item.product_id,
      product_name: prod.product_name,
      category: prod.category,
      price: prod.price,
      quantity: item.quantity,
      revenue: parseFloat(((item.quantity * item.unit_price) - item.discount_amount).toFixed(2)),
      brand: prod.brand,
      sku: prod.sku,
      rating: prod.rating,
      stock_quantity: prod.stock_quantity,
      country: cust.country,
      city: cust.city,
      customer_segment: cust.customer_segment,
      join_date: cust.join_date,
      shipping_mode: order.shipping_mode,
      payment_method: order.payment_method,
      discount_applied: order.discount_applied,
      unit_price: item.unit_price,
      discount_amount: item.discount_amount
    });
  });
  return master;
};

// 4. In-Browser JavaScript SQL Parser & Executor
export const executeSQL = (query) => {
  try {
    // 1. Strip comments
    // Strip block comments: /* ... */
    let noComments = query.replace(/\/\*[\s\S]*?\*\//g, '');
    // Strip line comments: -- ...
    noComments = noComments.split('\n')
                           .map(line => line.split('--')[0])
                           .join('\n');

    // Clean query whitespace and trailing semicolon
    const cleaned = noComments.replace(/\s+/g, ' ').replace(/;\s*$/, '').trim();
    const cleanedLower = cleaned.toLowerCase();

    if (!cleanedLower.startsWith('select')) {
      throw new Error("Syntax Error: Query must start with 'SELECT'");
    }
    if (!cleanedLower.includes('from')) {
      throw new Error("Syntax Error: Missing 'FROM' clause");
    }

    // ── Table and Column Validation ─────────────────────────────────────────
    const tableAliases = {};
    const tableNames = new Set();
    const sqlKeywords = ['join', 'on', 'where', 'group', 'order', 'left', 'right', 'inner', 'outer', 'limit', 'as', 'select', 'from', 'using', 'by', 'desc', 'asc', 'and', 'or', 'in', 'is', 'null', 'not', 'having'];
    
    // Parse tables and aliases using segment splitting to avoid regex overlap
    const segments = cleaned.split(/\b(?:from|join)\b/i);
    for (let i = 1; i < segments.length; i++) {
      const segment = segments[i].trim();
      const tokens = segment.split(/\s+/);
      if (tokens.length > 0 && tokens[0]) {
        // Strip any leading/trailing commas or parentheses from table name
        const tableName = tokens[0].toLowerCase().replace(/^[\(,\s]+|[\),\s]+$/g, '');
        tableNames.add(tableName);
        
        let alias = null;
        if (tokens.length > 1) {
          const secondWord = tokens[1].toLowerCase().replace(/^[\(,\s]+|[\),\s]+$/g, '');
          if (secondWord === 'as' && tokens.length > 2) {
            alias = tokens[2].toLowerCase().replace(/^[\(,\s]+|[\),\s]+$/g, '');
          } else if (!sqlKeywords.includes(secondWord)) {
            alias = secondWord;
          }
        }
        
        if (alias && !sqlKeywords.includes(alias)) {
          tableAliases[alias] = tableName;
        }
        tableAliases[tableName] = tableName;
      }
    }

    const dbTables = ['products', 'customers', 'orders', 'order_details'];
    for (const tbl of tableNames) {
      if (!dbTables.includes(tbl)) {
        throw new Error(`Table Error: Table '${tbl}' does not exist`);
      }
    }

    // Schema column definitions
    const tableColumns = {
      products: ['product_id', 'product_name', 'category', 'price', 'brand', 'sku', 'rating', 'stock_quantity'],
      customers: ['customer_id', 'customer_name', 'email', 'region', 'country', 'city', 'customer_segment', 'join_date'],
      orders: ['order_id', 'customer_id', 'order_date', 'status', 'shipping_mode', 'payment_method', 'discount_applied'],
      order_details: ['order_detail_id', 'order_id', 'product_id', 'quantity', 'unit_price', 'discount_amount']
    };

    const ignoredWords = new Set([
      'select', 'from', 'join', 'on', 'where', 'group', 'by', 'order', 'desc', 'asc', 'limit', 'as', 
      'and', 'or', 'in', 'is', 'null', 'not', 'left', 'right', 'inner', 'outer', 'having',
      'sum', 'count', 'avg', 'min', 'max', 'substr', 'coalesce', 'round', 'date', 'strftime',
      'total_qty', 'total_revenue', 'revenue', 'total_spent', 'monthly_revenue', 'period', 'month'
    ]);

    // Strip string literals before column tokenization
    const queryWithoutStrings = cleaned.replace(/'[^']*'/g, "''").replace(/"[^"]*"/g, '""');

    // Tokenize and validate columns
    const colRegex = /\b([a-zA-Z0-9_]+)(?:\.([a-zA-Z0-9_]+))?\b/g;
    let colMatch;
    while ((colMatch = colRegex.exec(queryWithoutStrings)) !== null) {
      const word1 = colMatch[1];
      const word2 = colMatch[2];
      
      if (word2) {
        const prefixLower = word1.toLowerCase();
        const colLower = word2.toLowerCase();
        
        if (/^\d+$/.test(prefixLower) || /^\d+$/.test(colLower)) continue;
        
        const tableName = tableAliases[prefixLower];
        if (!tableName) {
          throw new Error(`Syntax Error: Table prefix or name '${word1}' is not defined in FROM/JOIN clauses`);
        }
        if (!tableColumns[tableName].includes(colLower)) {
          throw new Error(`Column Error: Column '${word2}' does not exist in table '${tableName}'`);
        }
      } else {
        const wordLower = word1.toLowerCase();
        if (/^\d+$/.test(wordLower)) continue;
        if (ignoredWords.has(wordLower)) continue;
        if (tableNames.has(wordLower)) continue;
        if (tableAliases[wordLower]) continue;
        
        let found = false;
        for (const tbl of tableNames) {
          if (tableColumns[tbl] && tableColumns[tbl].includes(wordLower)) {
            found = true;
            break;
          }
        }
        
        if (!found) {
          // Check if defined as an alias in SELECT clause
          const selectClause = cleanedLower.substring(0, cleanedLower.indexOf('from'));
          const aliasRegex = new RegExp(`\\bas\\s+${wordLower}\\b|\\b[^,\\s]+\\s+${wordLower}\\b`, 'i');
          if (aliasRegex.test(selectClause)) {
            continue;
          }
          throw new Error(`Column Error: Column '${word1}' does not exist in the queried tables`);
        }
      }
    }

    // ── Enforce Correct Joins and Tables for Targets ──────────────────────
    const stripped = cleanedLower.replace(/\b[a-zA-Z0-9_]+\./g, '');
    
    // Check which Week 1 target this query matches and enforce its joins/tables
    const isTopProducts = cleanedLower.includes('product_name') && (cleanedLower.includes('sum(quantity)') || cleanedLower.includes('sum(od.quantity)'));
    const isRegionalRevenue = cleanedLower.includes('region') && cleanedLower.includes('sum(') && (cleanedLower.includes('price') || cleanedLower.includes('revenue') || cleanedLower.includes('quantity'));
    const isHighValueCust = cleanedLower.includes('customer_name') && cleanedLower.includes('sum(');
    const isMonthlyTrends = cleanedLower.includes('date') || cleanedLower.includes('month') || cleanedLower.includes('substr');

    if (isTopProducts) {
      if (!tableNames.has('products') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must select from or join the 'products' and 'order_details' tables.");
      }
      const hasProductJoin = /product_id\s*=\s*product_id/i.test(stripped);
      if (!hasProductJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'products' and 'order_details' on their 'product_id' fields.");
      }
    } else if (isRegionalRevenue) {
      if (!tableNames.has('customers') || !tableNames.has('orders') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must join 'customers', 'orders', and 'order_details' tables to calculate regional revenue.");
      }
      const hasCustomerJoin = /customer_id\s*=\s*customer_id/i.test(stripped);
      const hasOrderJoin = /order_id\s*=\s*order_id/i.test(stripped);
      if (!hasCustomerJoin || !hasOrderJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'customers' to 'orders' on 'customer_id', and 'orders' to 'order_details' on 'order_id'.");
      }
    } else if (isHighValueCust) {
      if (!tableNames.has('customers') || !tableNames.has('orders') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must join 'customers', 'orders', and 'order_details' tables to calculate customer spending.");
      }
      const hasCustomerJoin = /customer_id\s*=\s*customer_id/i.test(stripped);
      const hasOrderJoin = /order_id\s*=\s*order_id/i.test(stripped);
      if (!hasCustomerJoin || !hasOrderJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'customers' to 'orders' on 'customer_id', and 'orders' to 'order_details' on 'order_id'.");
      }
    } else if (isMonthlyTrends) {
      if (!tableNames.has('orders') || !tableNames.has('order_details')) {
        throw new Error("Table Error: Missing required tables. You must join 'orders' and 'order_details' tables to calculate monthly sales trends.");
      }
      const hasOrderJoin = /order_id\s*=\s*order_id/i.test(stripped);
      if (!hasOrderJoin) {
        throw new Error("Join Error: Missing or incorrect join condition. You must join 'orders' and 'order_details' on their 'order_id' fields.");
      }
    }

    // 2. Identify simple SELECT * queries
    const selectAllMatch = cleaned.match(/^select\s+\*\s+from\s+(\w+)$/i);
    if (selectAllMatch) {
      const tblName = selectAllMatch[1].toLowerCase();
      if (tables[tblName]) {
        const cols = Object.keys(tables[tblName][0]);
        const rows = tables[tblName].map(r => cols.map(c => r[c]));
        return { success: true, columns: cols, rows: rows };
      } else {
        throw new Error(`Table Error: Table '${selectAllMatch[1]}' does not exist`);
      }
    }

    // 3. Immersive SQL analytical queries matching Week 1 targets
    const master = getMasterTable();

    // Query 1: Top Products by Quantity
    if (cleanedLower.includes('product_name') && (cleanedLower.includes('sum(quantity)') || cleanedLower.includes('sum(od.quantity)')) && cleanedLower.includes('group by')) {
      const map = {};
      master.forEach(item => {
        if (!map[item.product_name]) map[item.product_name] = 0;
        map[item.product_name] += item.quantity;
      });
      const columns = ["product_name", "total_qty"];
      let rows = Object.entries(map).map(([name, qty]) => [name, qty]);
      
      if (cleanedLower.includes('desc')) {
        rows.sort((a, b) => b[1] - a[1]);
      } else {
        rows.sort((a, b) => a[1] - b[1]);
      }
      
      const limitMatch = cleanedLower.match(/limit\s+(\d+)/);
      if (limitMatch) {
        rows = rows.slice(0, parseInt(limitMatch[1]));
      }

      return { success: true, columns, rows };
    }

    // Query 2: Regional Revenues
    if (cleanedLower.includes('region') && cleanedLower.includes('sum(') && (cleanedLower.includes('price') || cleanedLower.includes('revenue') || cleanedLower.includes('quantity')) && cleanedLower.includes('group by')) {
      const map = {};
      master.forEach(item => {
        if (!map[item.region]) map[item.region] = 0;
        map[item.region] += item.revenue;
      });
      const columns = ["region", "revenue"];
      let rows = Object.entries(map).map(([reg, rev]) => [reg, parseFloat(rev.toFixed(2))]);
      
      if (cleanedLower.includes('desc')) {
        rows.sort((a, b) => b[1] - a[1]);
      } else if (cleanedLower.includes('asc')) {
        rows.sort((a, b) => a[1] - b[1]);
      }
      return { success: true, columns, rows };
    }

    // Query 3: Highest-value Customers (spent / value)
    if (cleanedLower.includes('customer_name') && cleanedLower.includes('sum(') && cleanedLower.includes('group by')) {
      const map = {};
      master.forEach(item => {
        if (!map[item.customer_name]) map[item.customer_name] = 0;
        map[item.customer_name] += item.revenue;
      });
      const columns = ["customer_name", "total_spent"];
      let rows = Object.entries(map).map(([name, spent]) => [name, parseFloat(spent.toFixed(2))]);
      
      if (cleanedLower.includes('desc')) {
        rows.sort((a, b) => b[1] - a[1]);
      }
      const limitMatch = cleanedLower.match(/limit\s+(\d+)/);
      if (limitMatch) {
        rows = rows.slice(0, parseInt(limitMatch[1]));
      }
      return { success: true, columns, rows };
    }

    // Query 4: Monthly Sales Trends
    if (cleanedLower.includes('date') || cleanedLower.includes('month') || cleanedLower.includes('substr')) {
      const map = {};
      master.forEach(item => {
        const month = item.order_date.substring(0, 7);
        if (!map[month]) map[month] = 0;
        map[month] += item.revenue;
      });
      const columns = ["month", "monthly_revenue"];
      let rows = Object.entries(map).map(([mth, rev]) => [mth, parseFloat(rev.toFixed(2))]);
      rows.sort((a, b) => a[0].localeCompare(b[0]));
      return { success: true, columns, rows };
    }

    // Fallback: SELECT columns FROM table WHERE filter
    const fromMatch = cleaned.match(/from\s+(\w+)/i);
    if (fromMatch) {
      const tblName = fromMatch[1].toLowerCase();
      if (tables[tblName]) {
        let list = [...tables[tblName]];
        
        // Handle WHERE filter (e.g., WHERE region = 'Europe')
        const whereMatch = cleaned.match(/where\s+(\w+)\s*=\s*['"]?([\w\s-]+)['"]?/i);
        if (whereMatch) {
          const colName = whereMatch[1].toLowerCase();
          const filterValue = whereMatch[2].trim();
          list = list.filter(item => String(item[colName] || '').toLowerCase() === filterValue.toLowerCase());
        }

        // Handle SELECT columns
        const selectPart = cleaned.substring(6, cleanedLower.indexOf('from')).trim();
        let cols = [];
        if (selectPart === '*') {
          cols = Object.keys(tables[tblName][0]);
        } else {
          cols = selectPart.split(',').map(c => c.trim().split('.').pop().split(' ').shift());
        }

        // Validate columns
        cols.forEach(c => {
          if (!tables[tblName][0].hasOwnProperty(c)) {
            throw new Error(`Column Error: Column '${c}' does not exist in table '${fromMatch[1]}'`);
          }
        });

        const rows = list.map(r => cols.map(c => r[c]));
        return { success: true, columns: cols, rows: rows };
      }
    }

    throw new Error("SQL Parser Warning: The query is complex. Check schema references, ensure GROUP BY syntax is formatted like: GROUP BY p.product_name, and try again.");
  } catch (error) {
    return { success: false, error: error.message };
  }
};
