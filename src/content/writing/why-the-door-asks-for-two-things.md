---
title: Why our door asks for two things
address: why-the-door-asks-for-two-things
date: 2026-12-26
summary: A fingerprint or a card on its own is not enough. Here is what each check proves, and what our graduation project still does not solve.
lang: en
project: fantex
---

FANTEX is the access control system Fares and I are building for our graduation project. A small terminal sits by the door. The desktop app decides who gets in.

The first design question was simple: is one check enough?

## What one check proves

A card proves that someone is holding the card. It does not prove who they are. Cards get lent, lost and stolen.

A fingerprint is harder to borrow, but one sensor reading is still one thing to fool. If it fails, nothing stands behind it.

So we ask for both. More important, we ask that **both belong to the same employee**.

## The rule that matters

Imagine two employees, Sara and Yusuf. Sara puts her finger on the sensor. Yusuf taps his card. Both are valid. Both people work here.

The door must still say no.

If we only checked "valid finger" and "valid card", this would pass. The rule compares the two owners:

```
finger owner == card owner   ->  continue
finger owner != card owner   ->  deny, raise an alert
```

The two checks also have to happen within 15 seconds. After that, the person types a password on the keypad, or enters a code sent by email, or both.

## Keeping an honest record

Every attempt is written to a log, and each entry carries a value calculated from the entry before it. Change one old line and the chain no longer matches. The app can then show that someone edited the history.

This does not stop a person from tampering. It makes the tampering visible.

## What it does not solve yet

- The cable between the terminal and the computer is not encrypted. Someone who can read that line can read the typed password.
- The current terminal shows the decision on its screen, lights and buzzer. It does not drive a real lock yet.
- Someone who holds both the database and the secret key can rewrite everything.

I would rather list these than let a reader find them. Knowing where a system stops is part of designing it.
