# শিক্ষা সাথী (PWA)

## ১. GitHub Pages-এ আপলোড
1. github.com-এ নতুন repository খুলুন (যেমন `shikkha-sathi`), Public রাখুন।
2. `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` ফোল্ডার আপলোড করুন (`worker.js` আপলোড না করলেও চলে)।
3. Settings → Pages → Branch: `main`, folder: `/ (root)` → Save।
4. ১-২ মিনিট পর লিংক পাবেন: `https://YOUR-USERNAME.github.io/shikkha-sathi/`

## ২. AI সার্ভার (Cloudflare Worker) — প্রশ্ন-উত্তর ও MCQ-এর জন্য জরুরি
API key সরাসরি index.html-এ বসাবেন না (সবাই দেখে ফেলবে)।
1. console.anthropic.com থেকে API key নিন।
2. dash.cloudflare.com → Workers & Pages → Create Worker → `worker.js`-এর কোড পেস্ট করুন।
3. `ALLOWED` লাইনে নিজের `https://YOUR-USERNAME.github.io` বসান।
4. Worker → Settings → Variables → Secret: নাম `ANTHROPIC_API_KEY`, মান আপনার key।
5. Deploy করে Worker URL কপি করুন।
6. `index.html`-এ `API_URL="..."` লাইনে সেই URL বসিয়ে GitHub-এ আবার commit করুন।

## ৩. Android-এ ইনস্টল
1. Chrome-এ আপনার GitHub Pages লিংক খুলুন।
2. ⋮ মেনু → **Install app** (বা Add to Home screen)।
3. হোম স্ক্রিনে "শিক্ষা সাথী" আইকন আসবে, অ্যাপের মতো খুলবে।

নোট: API ব্যবহারে খরচ হয়। Anthropic Console-এ spending limit দিয়ে রাখুন।
