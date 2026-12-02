# Bus Tracker · ബസ് എവിടെ?

## ഫയലുകൾ
- index.html : വിദ്യാർത്ഥികൾ കാണുന്ന പേജ്
- driver.html : ബസ്സിലെ ഫോണിൽ തുറക്കേണ്ട പേജ് (GPS അയക്കുന്നു)
- routes.js : റൂട്ടുകൾ + സ്റ്റോപ്പുകളുടെ മലയാളം/ಕನ್ನಡ/English പേരുകൾ + ലൊക്കേഷൻ (STOPS)
- config.js : Firebase URL
- firebase-rules.json : Firebase Rules (ഇത് പേസ്റ്റ് ചെയ്യണം)

## 1. Firebase Rules (ഇതാണ് ഏറ്റവും പ്രധാനം)
Firebase Console → Realtime Database → Rules → firebase-rules.json-ലെ മുഴുവൻ ഒട്ടിക്കുക → Publish.
(Test mode 30 ദിവസം കഴിഞ്ഞാൽ തനിയെ ലോക്ക് ആകും. അതാണ് സാധാരണ "പെട്ടെന്ന് നിന്നു പോകുന്ന" കാരണം.)

## 2. ഓൺലൈൻ ആക്കൽ
ഫോൾഡർ Netlify Drop / GitHub Pages / Cloudflare Pages-ൽ ഇടുക. GPS-ന് HTTPS നിർബന്ധം.

## 3. ഡ്രൈവറുടെ ഫോൺ
1. Chrome-ൽ https://നിങ്ങളുടെ-സൈറ്റ്/driver.html തുറക്കുക (Home screen-ലേക്ക് ചേർക്കാം)
2. ഫോണിൽ Location ഓൺ, Chrome-ന് Location = Allow
3. ബസ് നമ്പർ തിരഞ്ഞെടുത്ത് "തുടങ്ങുക"
4. ഫോൺ ചാർജിൽ, സ്ക്രീൻ ഓൺ, Chrome മുന്നിൽ തുറന്ന് വെക്കുക
5. ട്രിപ്പ് കഴിയുമ്പോൾ "നിർത്തുക"

## 4. സ്റ്റോപ്പ് ലൊക്കേഷൻ ശരിയാക്കൽ
routes.js-ലെ lat/lng ഏകദേശമാണ്; ചിലതിന് ഇല്ല. ബസ് സ്റ്റോപ്പിൽ എത്തുമ്പോൾ driver.html-ലെ
"സ്റ്റോപ്പ് ലൊക്കേഷൻ രേഖപ്പെടുത്തുക" ഉപയോഗിച്ചാൽ ശരിയായ GPS Firebase-ൽ സേവ് ആകും, മാപ്പ് അത് ഉപയോഗിക്കും.
