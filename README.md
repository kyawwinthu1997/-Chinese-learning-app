# 学中文 PWA - တရုတ်စာလေ့လာ App

## 📁 Folder Structure
```
chinese-pwa/
├── public/
│   ├── index.html       ← PWA HTML (ဒီ file ထဲ SW register လုပ်ထားသည်)
│   ├── manifest.json    ← App name, icon, color သတ်မှတ်ချက်
│   └── sw.js            ← Service Worker (offline အလုပ်လုပ်ဖို့)
├── src/
│   ├── App.jsx          ← App အဓိက code (chinese-learning-app.jsx)
│   └── index.js         ← React entry point
└── package.json
```

---

## 🚀 Netlify တင်နည်း (အဆင့်တိုင်း)

### အဆင့် ၁ — GitHub account ဖွင့်ပါ
- github.com သွားပါ
- "Sign up" နှိပ်ပြီး account ဖွင့်ပါ

### အဆင့် ၂ — Repository အသစ်ဖွင့်ပါ
- GitHub မှာ "New repository" နှိပ်ပါ
- Name: `chinese-learning-app`
- "Create repository" နှိပ်ပါ

### အဆင့် ၃ — Files များ upload လုပ်ပါ
- Repository ထဲ "uploading an existing file" နှိပ်ပါ
- ဒီ folder ထဲရှိ files အားလုံး drag & drop လုပ်ပါ
- "Commit changes" နှိပ်ပါ

### အဆင့် ၄ — Netlify မှာ deploy လုပ်ပါ
- netlify.com သွားပါ
- "Sign up with GitHub" နှိပ်ပါ
- "Add new site" → "Import from Git" နှိပ်ပါ
- GitHub repository ရွေးပါ
- "Deploy site" နှိပ်ပါ
- ✅ Link ရပါပြီ! (ဥပမာ - https://chinese-app-abc123.netlify.app)

---

## 📲 ဖုန်းမှာ Install လုပ်နည်း

### Android (Chrome)
1. Link ကို Chrome မှာ ဖွင့်ပါ
2. Menu (⋮) → "Add to Home screen" နှိပ်ပါ
3. "Add" နှိပ်ပါ
4. Home screen မှာ App icon ပေါ်လာပါပြီ ✅

### iPhone (Safari)
1. Link ကို Safari မှာ ဖွင့်ပါ
2. Share button (□↑) နှိပ်ပါ
3. "Add to Home Screen" နှိပ်ပါ
4. "Add" နှိပ်ပါ ✅

---

## ✨ PWA Features
- 📲 Home screen install လုပ်နိုင်သည်
- 📶 Offline မှာလည်း အလုပ်လုပ်သည် (တစ်ကြိမ်ဖွင့်ပြီးနောက်)
- 🚀 App လိုမျိုး full screen ပွင့်သည်
- 🆓 Play Store မလိုဘဲ Link မျှဝေလို့ရသည်
