---
title: FANTEX
order: 1
scene: door-02
headline: This door checks twice
teaser: My graduation project. The finger and the card must belong to the same person. Then the keypad asks for a password.
summary: A door terminal that checks a fingerprint, a card and a password before it says yes.
status: Graduation project, team of two
stack: [Python, PySide6, SQLite, ESP32-S3]
shots:
  - src: /img/fantex-dashboard.webp
    text: Console
    text_ar: لوحة المراقبة
  - src: /img/fantex-alerts.webp
    text: Alerts
    text_ar: التنبيهات
home: true
ground: "#101a2c"
line: A door that checks a fingerprint, a card and a password. The desktop program decides, records every attempt and raises alerts.
line_ar: باب يتحقق من البصمة والبطاقة وكلمة السر. البرنامج يقرر ويسجل كل محاولة وينبه عند الخطر.
title_ar: نظام دخول ذكي
---

## The problem

A card can be lent. A single check can be fooled. FANTEX asks for a fingerprint and a card that belong to the same employee, then a password on the keypad, an emailed code, or both.

## My part

I work on the software: the desktop application, the security design and the tests. Fares Sheikho Salo builds the hardware and firmware.

## How a visit works

1. Place a finger on the sensor. The screen confirms it.
2. Tap the card within 15 seconds. It must belong to the same person.
3. Type the password on the 16-key pad.
4. The app decides. The terminal shows green or red and beeps.

## Decisions worth explaining

- **Every attempt is logged in a chain.** Each entry depends on the one before it, so edits to old entries can be detected.
- **The terminal does not decide.** It reports what it read. The app holds the rules.
- **A simulated terminal speaks the same protocol.** The software can be tested without the hardware.

## Not finished

The terminal does not drive a real lock yet, and the cable to the computer is not encrypted.
