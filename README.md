# Bus Tracker (മംഗലാപുരം വിദ്യാർത്ഥികൾക്ക്)

## ഫയലുകൾ
- index.html : വിദ്യാർത്ഥികൾ കാണുന്ന പേജ് (മാപ്പ്, സ്റ്റോപ്പുകൾ, സമയം, ലൈവ് ബസ്)
- driver.html : ബസ്സിലെ ഫോണിൽ തുറക്കേണ്ട പേജ് (GPS അയക്കുന്നു)
- routes.js : ബസ് നമ്പർ, സ്റ്റോപ്പുകൾ (മലയാളം/English/കന്നഡ), സമയം, റൂട്ട് വര
- config.js : Firebase ലിങ്ക്

## GPS ലൈവ് ലൊക്കേഷൻ സെറ്റപ്പ് (ഫ്രീ)
1. console.firebase.google.com -> Create project
2. Build -> Realtime Database -> Create (test mode)
3. ഡാറ്റാബേസിൻ്റെ URL (https://xxxx-default-rtdb.firebaseio.com) config.js-ൽ ഒട്ടിക്കുക
4. Rules: {"rules":{"buses":{".read":true,".write":true}}}  (തുടക്കത്തിന് മാത്രം; പിന്നീട് സുരക്ഷിതമാക്കണം)

## റൂട്ട് വര (path) ഉണ്ടാക്കാൻ
- ബസ്സിൽ യാത്ര ചെയ്യുമ്പോൾ "GPS Logger" ആപ്പ് ഓൺ ആക്കുക -> GPX ഫയൽ കിട്ടും
- GPX-ലെ lat/lon പോയിൻ്റുകൾ routes.js-ലെ path-ൽ [lat, lng] ആയി ചേർക്കുക (gpx.studio ഉപയോഗിക്കാം)
- സ്റ്റോപ്പുകൾ: Google Maps-ൽ ലോംഗ് പ്രെസ് ചെയ്ത് കോർഡിനേറ്റ് എടുക്കുക

## ഓൺലൈൻ ആക്കാൻ (ഫ്രീ)
- ZIP Netlify Drop (app.netlify.com/drop)-ൽ വലിച്ചിടുക, അല്ലെങ്കിൽ GitHub Pages
- GPS പ്രവർത്തിക്കാൻ HTTPS വേണം (ഇവ രണ്ടും HTTPS തരും)
- ഡ്രൈവർ ഫോണിൽ: https://നിങ്ങളുടെ-സൈറ്റ്/driver.html

## ശ്രദ്ധിക്കുക
- ഡ്രൈവറുടെ ഫോൺ ചാർജിൽ വെക്കുക, സ്ക്രീൻ ഓൺ ആയിരിക്കണം
- routes.js-ലെ ഡാറ്റ SAMPLE ആണ്, യഥാർത്ഥ ഡാറ്റ ചേർക്കണം
