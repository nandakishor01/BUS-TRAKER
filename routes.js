// മംഗലാപുരം സിറ്റി ബസ് റൂട്ടുകൾ. സ്റ്റോപ്പുകൾ " – " ഇട്ട് വേർതിരിക്കുന്നു.
const A="State Bank – K.S. Rao Road – PVS – Empire Mall – Ballalbagh – Lalbagh";
const B=A+" – Ladyhill – Chilimbi – Urva Store – Kottara Chowki – Kuloor – Panambur – Suratkal – Kana – Krishnapur – Katipalla";
const C=A+" – Saibeen Complex – Bharat Mall – KSRTC Bus Stand – Kapikad – Balebail – Kottara Cross – Kuntikana";
const D="State Bank – Jyothi – Bunts Hostel – Mallikatte – Kadri";
const E="State Bank – Balmatta – Jyothi – Kankanady – Pumpwell";
const F=E+" – Thokkottu";
const G="State Bank – Car Street – Mannagudda – Ladyhill – Chilimbi – Urva Stores";
const H="State Bank – Jyothi – Bendoorwell – Mallikatte – Kadri – Bikkarnakatta – Kulshekar";
const I="State Bank – Falnir – Kankanady – Bendoorwell – Mallikatte – Kadri";
const J="Mangaladevi – Morgan Gate – Nandigudda – Kankanady – Mallikatte – Kadri Market – Nanthur – Akashavani – Bejai – KSRTC Bus Stand – Bharat Mall – Lalbagh – Ladyhill – Kuloor – Baikampady – Surathkal";
const K="State Bank – Jyothi – Bunts Hostel – Mallikatte – Nanthur – Bikkarnakatta – Kulshekar – Vamanjoor – Gurupura – Kaikamba – Bajpe";
const L="State Bank – Jyothi – Balmatta – Kankanady – Mallikatte – Kadri – Nanthur – Bikkarnakatta – Maroli – Padil";
const M="State Bank – K.S. Rao Road – Lalbagh – Ladyhill – Kuloor – Kudremukh Housing Colony – Hudco Colony – Govt. Womens polytechnic – Govt. Quarters – Kavoor – Bondel";
const N="State Bank – Jyothi – Bendoorwell – Mallikatte – Kadri – Nanthur – Akashavani – K.P.T – Yeyyadi – Konchadi – Padangady – Bondel";

const RAW = {
"1":G+" – Kavoor – MCF colony – Kunjathbail",
"1A":"State Bank – Lalbagh – Urva Stores – Kulur – Thannir Bavi",
"1B":G+" – Kodikal",
"2":"State Bank – Lalbagh – Ashoknagar – Baikampady – Suratkal – Mukka",
"2A":"State Bank – Lalbagh – Ashoknagar – Baikampady – Suratkal – Mukka – Sasihitlu",
"2C":"State Bank – Lalbagh – Ashoknagar – Baikampady – Baikampady Industrial Estate – Jokatte",
"2D":"State Bank – Lalbagh – Ashoknagar – Baikampady – Baikampady Industrial Estate – Jokatte – Parkodi",
"2E":"Kankanady – Jyothi – Lalbagh – Ashoknagar – Baikampady – Baikampady Industrial Estate – Jokatte – Kalavar – Bajpe",
"2F":"Kankanady – Jyothi – Lalbagh – Ashoknagar – Baikampady – Baikampady Industrial Estate – Jokatte – Kalavar – Bajpe",
"3":"State Bank – Falnir – Bendoorwell – Mallikatte – Kadri – Bikkarnakatta – Kulshekar – Kudupu – Vamanjoor – Moodushedde",
"3A":H+" – Kudupu – Vamanjoor – Moodushedde",
"3B":"Mangaladevi – Kankanady – Mallikatte – Kadri – Bikkarnakatta – Kulshekar – Kudupu – Vamanjoor – Moodushedde",
"3D":"State Bank – Jyothi – Bunts Hostel – Kadri – Vamanjoor – Ulaibettu",
"4":I+" – Bikkarnakatta – Kulshekar – Kulshekar Chowki",
"4A":I+" – Nanthur – Kulshekar – Kaikamba – Neermarga – Merlapadavu",
"4C":I+" – Nanthur – Kulshekar – Kaikamba – Neermarga",
"5":"State Bank – Jyothi – Bendoorwell – Kankanady – Nandigudda – Marnamikatta – Morgan Gate",
"6A":H+" – Shaktinagar",
"6B":I+" – Bikkarnakatta – Kulshekar – Shaktinagar",
"6C":D+" – Bikkarnakatta – Kulshekar – Shaktinagar",
"7":"State Bank – Car Street – Alake – Mannagudda – Ladyhill – Chilimbi – Urva Stores",
"9A":"State Bank – Pandeshwar – Jeppu – Morgan Gate – Jeppupatna – Ekkur – Mugeru – Bajal – Bajal Pakkaladka – J.M. Road",
"9B":"State Bank – Jyothi – Pumpwell – Ekkur – Mugeru – Bajal – Bajal Pakkaladka – J.M. Road",
"10A":E+" – Nagori – Padil – Kannurbettu – Adyar – Adyar Launch Jetty",
"10B":"State Bank – Jyothi – Balmatta – Kankanady – Pumpwell – Nagori – Padil – Kannurbettu – Adyar – Adyar Launch Jetty",
"11A":"State Bank – Falnir – Kankanady – Nagori – Garodi – Padil – Kannurbettu",
"11B":"State Bank – Falnir – Kankanady – Nagori – Garodi – Padil – Jalligudde",
"12A":D+" – Bikkarnakatta – Kulshekar – Kudupu – Vamanjoor – Gurupura – Kaikamba – Addoor – Polali",
"12B":D+" – Bikkarnakatta – Kulshekar – Kudupu – Vamanjoor – Gurupura – Kaikamba – Addoor – Polali – Kolthamajal",
"13":"State Bank – Car Street – Mannagudda – Ladyhill – Chilimbi – Urva Stores",
"13A":"State Bank – Car Street – Mannagudda – Ladyhill – Chilimbi – Urva Stores – Kottara",
"13C":M,
"13D":M+" – Padangady – Pacchanady Beggari Colony",
"13E":"Mangaladevi – Bendoorwell – Jyothi – Lalbagh – Ladyhill – Kuloor – Kudremukh Housing Colony – Hudco Colony – Govt. Womens polytechnic – Govt. Quarters – Kavoor – Bondel",
"14A":N,
"14B":"State Bank – Falnir – Bendoorwell – Mallikatte – Kadri – Nanthur – Akashavani – K.P.T – Yeyyadi – Konchadi – Padangady – Bondel",
"14C":"Mangaladevi – Morgan Gate – Attavara – Yemmekere – Nandigudda – Kankanady – Mallikatte – Kadri – Nanthur – Akashavani – K.P.T – Yeyyadi – Konchadi – Padangady – Bondel",
"15":J,
"15A":J+" – Krishnapur – Katipalla",
"15B":J+" – Krishnapur – Katipalla – Chelairpadavu",
"16":"State Bank – Mission Street – Azizzudin Road – Kandathpalli – Mandi – Gokarnath Temple – Kudroli – Bokkapatna – Boloor – Sulthan Battery",
"16A":"State Bank – Car Street – Alake – Kudroli – Bokkapatna – Boloor – Sulthan Battery",
"17":C+" – Konchadi – Mullakadu – Kavoor – Maravoor – Kunjathbail",
"17A":C+" – Konchadi – Mullakadu – Kavoor – Maravoor – Kunjathbail",
"17B":C+" – Konchadi – Mullakadu – Kavoor – Maravoor – Kunjathbail",
"18":"State Bank – Pandeshwar – Hoige Bazar – Bolar – Jeppu Market – Morgan Gate",
"19":"State Bank – Hampankatta – Jyothi – PVS – Empire Mall – Ballalbagh – Lalbagh – Saibeen Complex – Bharat Mall – KSRTC Bus Stand – Bejai – K.P.T – Yeyyadi – Konchadi – Padavinangadi – Bondel – Pacchanady",
"21":D+" – Nanthur – Bikkarnakatta – Kulshekar – Kaikamba – Neermarga",
"22":K,
"22A":K+" – Bajpe Aerodrome",
"23":"State Bank – Jyothi – Balmatta – Kankanady – Pumpwell – Nagori – Garodi – Padil – Faisalnagar",
"27":"State Bank – Attavar – Nandigudda – Marnamikatta – Mangaladevi",
"27A":"State Bank – Attavar – Nandigudda – Marnamikatta – Mangaladevi – Mulihitlu",
"29":"State Bank – Pandeshwar – Yemmekere – Bolar – Jeppu Market – Morgan Gate",
"30":L,
"30A":L+" – Kannurbettu – Adyar",
"30B":L+" – Kannurbettu – Adyar – Adyar Launch Jetty",
"31":"State Bank – PVS – Canara College – Empire Mall – Ballalbagh – Mannagudda – Urva Market – Shediguri",
"31A":"State Bank – K.S. Rao Road – PVS – Canara College – Empire Mall – Ballalbagh – Lalbagh – Ladyhill – Urva Market – Ashoknagar",
"31B":"State Bank – Car Street – Mannagudda – Urva Market – Ashoknagar – Dombel",
"33":C+" – Derebail – Konchadi – Akashbhavan",
"37":"State Bank – Jyothi – Balmatta – Kankanady – Mallikatte – Kadri – Nanthur – Bikkarnakatta – Maroli – Padil",
"41A":A+" – Ladyhill – Kuloor – Baikampady – Surathkal – Krishnapur – Katipalla – Chelairpadavu",
"42":F+" – Kotekar – Beeri – Talapady",
"43":F+" – Kotekar – Beeri – Talapady – Kinya",
"44A":F+" – Ullal – Someshwar",
"44B":F+" – Kotekar – Ellaradavu",
"44C":F+" – Ullal – Ullal Launch Jetty",
"44D":F+" – Ullal – Kotepura",
"45":B,
"45A":B+" – Chokkabettu",
"45B":B+" – Chokkabettu",
"45C":B+" – Mangalpete – Kaikamba",
"45D":B+" – Mangalpete – MRPL – Kuthethur",
"45E":B+" – Mangalpete – MRPL – Kaithakurneri",
"45F":B+" – Kaikamba",
"45G":A+" – Ladyhill – Chilimbi – Urva Store – Kottara Chowki – Kuloor – Panambur – Suratkal – Kana – Mason Road – Janatha Colony",
"45H":B+" – Madhyapadavu",
"47":C+" – Kavoor – Maravoor – Bajpe",
"47A":C+" – Kavoor – Maravoor – Bajpe",
"47B":C+" – Kavoor – Maravoor – Bajpe – Bajpe Aerodrome",
"47C":C+" – Kavoor – Maravoor – Bajpe – Bajpe Aerodrome – Bhatrakere – Kattalsara",
"48":"State Bank – Jyothi – Bunts Hostel – Mallikatte – Kadri – Nanthur Cross – KPT – Yeyyadi – Konchadi – Bondel – Kavoor – Maravoor – Bajpe",
"48A":"State Bank – Hampankatta – Jyothi – PVS – Empire Mall – Ballalbagh – Lalbagh – Saibeen Complex – Bharat Mall – KSRTC Bus Stand – Bejai – Bejai Church – Yeyyadi – Konchadi – Bondel – Kavoor – Maravoor – Bajpe",
"51":F+" – Deralakatte – Mangalore University – Konaje",
"51A":F+" – Deralakatte – Mangalore University – Konaje – Inoli",
"53":B+" – Soorinje – Tibar",
"53A":"Kankanady – Pumpwell – Nanthur – Kadri – Kuloor – Suratkal – Chokkabettu – Katipalla – Soorinje – Tibar",
"54":F+" – Beeri – Maddur – Natekal – Manjanady – Thaudugoli",
"54A":F+" – Deralakatte – Natekal – Manjanady – Thaudugoli",
"55":F+" – Kuthar – Deralakatte – Natekal – Konaje – Fajir – Harekal – Pavoor",
"59":A+" – Ladyhill – Kuloor – Baikampady – Chitrapur – Hosabettu – Suratkal"
};

// പ്രധാന സ്റ്റോപ്പുകളുടെ മലയാളം/കന്നഡ പേരുകൾ (ബാക്കി പിന്നീട് ചേർക്കാം)
const ML = {"State Bank":"സ്റ്റേറ്റ് ബാങ്ക്","Lalbagh":"ലാൽബാഗ്","Kadri":"കദ്രി","Jyothi":"ജ്യോതി","Kankanady":"കങ്കനാടി","Surathkal":"സൂറത്കൽ","Suratkal":"സൂറത്കൽ","Bajpe":"ബജ്പെ","Ullal":"ഉള്ളാൾ","Pumpwell":"പമ്പ്‌വെൽ","Mallikatte":"മല്ലിക്കട്ടെ","Hampankatta":"ഹംപൻകട്ട","Balmatta":"ബൽമട്ട","Kulshekar":"കുൽശേഖർ","Kavoor":"കാവൂർ","Konchadi":"കൊഞ്ചാടി","Mangaladevi":"മംഗളാദേവി","Bejai":"ബെജൈ","Falnir":"ഫൽനീർ","Katipalla":"കാട്ടിപ്പള്ള","Kuloor":"കൂളൂർ","Baikampady":"ബൈക്കമ്പാടി","Konaje":"കൊണാജെ","Nanthur":"നന്തൂർ","Yeyyadi":"ഏയ്യാടി","Bondel":"ബോണ്ടേൽ","Pandeshwar":"പാണ്ഡേശ്വർ","Jeppu":"ജെപ്പു","Mangalore University":"മംഗളൂരു യൂണിവേഴ്സിറ്റി","KSRTC Bus Stand":"KSRTC ബസ് സ്റ്റാൻഡ്","Bajpe Aerodrome":"ബജ്പെ വിമാനത്താവളം"};
const KN = {"State Bank":"ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್","Lalbagh":"ಲಾಲ್‌ಬಾಗ್","Kadri":"ಕದ್ರಿ","Jyothi":"ಜ್ಯೋತಿ","Kankanady":"ಕಂಕನಾಡಿ","Surathkal":"ಸುರತ್ಕಲ್","Suratkal":"ಸುರತ್ಕಲ್","Bajpe":"ಬಜ್ಪೆ","Ullal":"ಉಳ್ಳಾಲ","Pumpwell":"ಪಂಪ್‌ವೆಲ್","Mallikatte":"ಮಲ್ಲಿಕಟ್ಟೆ","Hampankatta":"ಹಂಪನಕಟ್ಟೆ","Balmatta":"ಬಲ್ಮಠ","Kulshekar":"ಕುಲಶೇಖರ","Kavoor":"ಕಾವೂರು","Konchadi":"ಕೊಂಚಾಡಿ","Mangaladevi":"ಮಂಗಳಾದೇವಿ","Bejai":"ಬೆಜೈ","Falnir":"ಫಳ್ನೀರ್","Katipalla":"ಕಟಿಪಳ್ಳ","Kuloor":"ಕೂಳೂರು","Baikampady":"ಬೈಕಂಪಾಡಿ","Konaje":"ಕೊಣಾಜೆ","Nanthur":"ನಂತೂರು","Yeyyadi":"ಎಯ್ಯಾಡಿ","Bondel":"ಬೊಂದೇಲ್","Pandeshwar":"ಪಾಂಡೇಶ್ವರ","Jeppu":"ಜೆಪ್ಪು","Mangalore University":"ಮಂಗಳೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ","KSRTC Bus Stand":"KSRTC ಬಸ್ ನಿಲ್ದಾಣ"};

const ROUTES = Object.keys(RAW).map(n => ({id:n, number:n, stops:RAW[n].split(" – ")}));
