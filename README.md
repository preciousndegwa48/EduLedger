# 📒 EduLedger — Glorious Kids Education Centre

**"Springs of Excellence" — Saika, Nairobi, Kenya**

EduLedger is a simple, fast web app built for **Glorious Kids Education Centre** in Saika, Nairobi to solve the problem of **poor record keeping and double records**.

Many schools write a paper receipt, then later type the same payment again into a computer system. The two records often don't match — leading to fee disputes, lost money, and students being sent home wrongly.

EduLedger fixes this: **Teacher types ONCE → Receipt is created + Balance is updated + SMS / WhatsApp is ready to send to parent in 1 Tap.**

No double work. No arguments. No forgetting to send receipt. One truth.

---

## ✨ Features

- **Record Payment in 10 Seconds** — Student name, class, term, total fees, amount paid
- **Term Selection** — Term 1 / Term 2 / Term 3, so fees are never mixed up between terms
- **Automatic Receipt Generation** — Receipt No. e.g EDU-001, date, balance
- **Automatic Balance Calculation** — Total Fees - Paid = Balance (with validation)
- **1-Tap SMS to Parent** — Click "Send SMS to Parent" → SMS app opens with parent number + message already filled. Teacher just taps SEND. No copy-paste, no forgetting. Works on kabambe phones
- **FREE WhatsApp Receipt** — Click "Send Receipt via WhatsApp" → WhatsApp opens with parent number + receipt already filled. Teacher just taps SEND. FREE, no SMS cost. Best for parents with smartphones
- **Search Records Instantly** — Type "Kamau" and see all his payments
- **Offline-Friendly Storage** — Records saved in browser with LocalStorage, never lost
- **Validation** — Stops wrong entries (paid > total, negative amounts, empty fields, missing phone)
- **Mobile-First Design** — Works perfectly on phone, the device teachers actually use

## 🎯 Problem It Solves

- Parents: "I paid, where is my receipt?"
- Schools: "Our receipt book and system don't agree"
- Teachers: "I have to write it twice" / "I forgot to send SMS"
- Students: Sent home because system says not paid, but receipt says paid
- Terms: "I paid for Term 2, why are you asking for Term 1?"

## 🛠️ Built With

- **HTML** — Structure
- **CSS** — Green, clean, M-Pesa-style design
- **JavaScript** — Logic, calculation, 1-Tap SMS (`sms:` link), WhatsApp (`wa.me` link), LocalStorage
- **No backend needed** — Runs 100% in browser

## 🚀 How To Use (For Teachers)

1. Open the EduLedger link on your phone
2. Enter Student Name, Class, Term, Parent Phone, Total Fees, Amount Paid
3. Select Method: M-Pesa / Cash / Bank
4. Click **Generate Receipt**
5. Choose how to send:
   - Parent has kabambe? → Click **Send SMS to Parent — 1 Tap** → Tap Send in SMS app
   - Parent has WhatsApp? → Click **Send Receipt via WhatsApp — Free** → Tap Send in WhatsApp
6. Done. Record is saved automatically.

## 🧪 Demo Example

Try this:
- Student: Kamau Mwangi
- Class: Grade 5
- Term: Term 2
- Parent Phone: 0722000001
- Total Fees: 20000
- Paid: 5000

You will get:
> Receipt No: EDU-001
> Term: Term 2
> Balance: KSh 15000
> Message: "Glorious Kids Education Centre, Saika - EduLedger: Received KSh 5000 for Kamau Mwangi (Grade 5, Term 2) via M-Pesa... Balance KSh 15000. Springs of Excellence. Thank you."

## 💰 Why Schools Pay For It

- Setup Fee: KSh 5,000 - 10,000 per school
- Monthly SMS Bundle: KSh 1,000 per school
- WhatsApp is FREE — saves school money on SMS
- Saves hours of double work every week
- Stops fee disputes instantly
- Parents trust the school because they get instant receipt

## 📱 Live Demo

Try it live here:

👉 **https://preciousndegwa48.github.io/EduLedger/**

Built for Glorious Kids Education Centre — Saika, Nairobi, Kenya

## 👩‍💻 Author

**Built by Precious Ndegwa**

Kenyan Software Engineer passionate about fixing record keeping in African schools with simple, accessible technology.

Built for **Glorious Kids Education Centre** — Saika, Nairobi, Kenya
Motto: *"Springs of Excellence"*

GitHub: [@preciousndegwa48](https://github.com/preciousndegwa48)
Live Demo: https://preciousndegwa48.github.io/EduLedger/

## 📄 License

Free to use for learning and for small schools. For commercial use, contact the author.

---
*EduLedger — If it's not in EduLedger, it didn't happen.*
*Glorious Kids Education Centre — Springs of Excellence*
