---
title: Market API
order: 6
home: true
ground: "#1a1033"
line: The server side of a grocery app. Accounts, one-time codes, products, cart, orders and coupons, with SQL I wrote myself.
line_ar: الجزء الخلفي لتطبيق بقالة. حسابات ورموز تحقق ومنتجات وسلة وطلبات وكوبونات، وكتبت أوامر SQL بنفسي.
title_ar: باك إند لتطبيق بقالة
scene: market
headline: Under a grocery app
teaser: Sign-in, products, cart, orders and coupons. No library hides the database, so I had to write the SQL.
summary: The backend of a grocery app, written while I was learning C# and layered design.
status: Learning project
stack: ["C#", ASP.NET Core 8, SQL Server]
link: https://github.com/ALi-ather/market-ecommerce-api

---

## The problem

I wanted to understand what happens under a shopping app, without a library hiding the database from me.

## What it covers

Sign-in, one-time codes, products, cart, orders, coupons, favourites, notifications and an admin side.

## Decisions worth explaining

- **No ORM.** All data access goes through ADO.NET and stored procedures, so I had to write the SQL.
- **Three layers.** Controllers receive the request, the business layer decides, the data layer talks to SQL Server.

## Not finished

There are no automated tests in the repository yet.
