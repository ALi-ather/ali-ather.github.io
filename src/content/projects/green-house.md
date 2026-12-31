---
title: Green House
order: 3
scene: green
headline: A shop for growers
teaser: An Arabic online store for farming products. The server sets every price, and two orders cannot take the same last item.
summary: An Arabic online store for farming products, with delivery fees for all 18 Iraqi governorates.
status: Built for a client
stack: [ASP.NET Core, PostgreSQL, React, TypeScript]
home: true
ground: "#12291c"
line: An online store in Arabic. Customers order from a phone, and the owner runs products, delivery fees and orders from one panel.
line_ar: متجر إلكتروني عربي. الزبون يطلب من الموبايل، وصاحب المتجر يدير المنتجات والتوصيل والطلبات من لوحة واحدة.
title_ar: متجر بذرة الزراعي
phone: /img/work/green-phone.webp
shots:
  - { src: /img/work/green-home.webp, text: Store front, text_ar: واجهة المتجر }
  - { src: /img/work/green-products.webp, text: Products, text_ar: المنتجات }
  - { src: /img/work/green-detail.webp, text: Product page, text_ar: صفحة المنتج }
---

## The problem

A farming shop needed an Arabic store where customers order without an account and the owner controls products, delivery fees and orders.

## Decisions worth explaining

- **The server sets the price.** The browser sends the product and the quantity. It never sends the amount to pay.
- **An order keeps its own copy of the price.** Changing a price later does not change old orders.
- **Stock changes in one database command.** Two orders cannot take the same last item.
- **An order moves in fixed steps:** new, processing, out for delivery, delivered. Any other jump is refused.

## Not finished

The backend was tested by hand, including two orders sent at the same moment. Automated tests are still missing.
