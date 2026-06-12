# 🚀 Vercel Pe Deploy Karne Ki Guide

## Step 1 — GitHub pe upload karo
1. github.com pe jaao, naya repository banao (e.g. `ujjain-cab-website`)
2. Is folder ke saare files upload karo (ya `git push` karo)

## Step 2 — Vercel se connect karo
1. vercel.com pe jaao → "Add New Project"
2. Apna GitHub account connect karo
3. `ujjain-cab-website` repo select karo
4. Framework: **Next.js** (auto-detect ho jaata hai)
5. "Deploy" click karo — ~2 minute mein live!

## Step 3 — Custom Domain lagao
1. Vercel dashboard → apna project → "Settings" → "Domains"
2. Domain naam type karo (e.g. `ujjaincabs.com`)
3. Vercel tumhe 2 DNS records dega (A record + CNAME)
4. Apne domain registrar (GoDaddy/BigRock) ke DNS settings mein ye records add karo
5. 5-30 minute mein domain live ho jaata hai ✅

## Kya Fix Hua Is Version Mein:
- ✅ Fleet mein sirf 3 gaadiyaan: Dzire, Ertiga, Innova (Tempo Traveller hata diya)
- ✅ Fleet ke Left/Right scroll buttons mobile pe bhi dikhte hain
- ✅ Booking form mein Tempo/Hatchback option hata diya
- ✅ Booking form mein Name + Phone field add ki
- ✅ Request Booking button WhatsApp pe poori info bhejta hai (naam, phone, pickup, drop, date, car)
- ✅ Call button (left) same number pe call karta hai jis pe WhatsApp hai
- ✅ WhatsApp button (right) same number pe hai
