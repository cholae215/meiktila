/**
 * Meiktila City Explorer — Shared UI Helpers, Navigation, SVG Icons & Fallback Media
 */
(function (global) {
  'use strict';

  const ICONS = {
    'bi-water': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
    'bi-building': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L9 7h6l-3-5z"/><path d="M7 11l5-4 5 4"/><path d="M5 21V11h14v10"/><path d="M2 21h20"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/></svg>',
    'bi-clock-history': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    'bi-stars': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg>',
    'bi-geo-alt': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    'bi-compass': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    'bi-telephone': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    'bi-envelope': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    'bi-menu': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    'bi-arrow-right': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  const LANGUAGE_KEY = 'meiktila_explorer_language';
  const MYANMAR = {
    'Home': 'ပင်မစာမျက်နှာ',
    'Attractions': 'လည်ပတ်စရာများ',
    'Nearby': 'အနီးအနား',
    'Cafe': 'ကော်ဖီဆိုင်',
    'Cafes': 'ကော်ဖီဆိုင်များ',
    'About': 'မိတ္ထီလာအကြောင်း',
    'Contact': 'ဆက်သွယ်ရန်',
    'Admin': 'စီမံခန့်ခွဲသူ',
    'Meiktila': 'မိတ္ထီလာ',
    'City Explorer': 'မြို့လေ့လာရေး',
    'Meiktila City Explorer': 'မိတ္ထီလာမြို့ လေ့လာရေး',
    'Explore Meiktila by the Lake': 'မိတ္ထီလာကန်ဘေးကို လေ့လာပါ',
    'Meiktila, Myanmar • City map reference: 20.8814° N, 95.8619° E': 'မိတ္ထီလာ၊ မြန်မာ • မြို့တည်နေရာမြေပုံညွှန်း: 20.8814° N, 95.8619° E',
    'Explore Meiktila landmarks, lakeside places, photographs, and local favourites.': 'မိတ္ထီလာ၏ အထင်ကရနေရာများ၊ ကန်ဘေးနေရာများ၊ ဓာတ်ပုံများနှင့် ဒေသခံနှစ်သက်ရာများကို လေ့လာကြည့်ပါ။',
    'Explore local photographs, lakeside views, and places to visit in Meiktila.': 'ဒေသခံဓာတ်ပုံများ၊ ကန်ဘေးရှုခင်းများနှင့် မိတ္ထီလာရှိ လည်ပတ်စရာနေရာများကို ကြည့်ရှုပါ။',
    'Find restaurants, cafés, and hotels around Meiktila.': 'မိတ္ထီလာမြို့ရှိ စားသောက်ဆိုင်များ၊ ကော်ဖီဆိုင်များနှင့် ဟိုတယ်များကို ရှာဖွေပါ။',
    'Explore Attractions': 'လည်ပတ်စရာများကို ကြည့်ရန်',
    'Welcome to Meiktila': 'မိတ္ထီလာမြို့မှ ကြိုဆိုပါသည်',
    'A Lakeside Town in Mandalay Region': 'မန္တလေးတိုင်းရှိ ကန်ဘေးမြို့တစ်မြို့',
    'Curated Landmarks': 'အထင်ကရနေရာများ',
    'Discovery Categories': 'အမျိုးအစားများ',
    'Nearby Services': 'အနီးအနားဝန်ဆောင်မှုများ',
    'Must-Visit Highlights': 'မဖြစ်မနေ သွားရောက်လည်ပတ်ရန်',
    'Featured Attractions': 'ရွေးချယ်ထားသော လည်ပတ်စရာများ',
    'Start your journey with places selected from the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုမှ ရွေးချယ်ထားသော နေရာများကို စတင်လေ့လာပါ။',
    'View All Attractions': 'လည်ပတ်စရာအားလုံး ကြည့်ရန်',
    'Browse by Interest': 'စိတ်ဝင်စားမှုအလိုက် ရှာရန်',
    'Explore Categories': 'အမျိုးအစားအလိုက် လေ့လာရန်',
    'Jump directly to lakes, pagodas, civic landmarks, or local culture.': 'ကန်၊ ဘုရား၊ မြို့ပြအထင်ကရနေရာများ သို့မဟုတ် ဒေသခံယဉ်ကျေးမှုကို ရွေးချယ်ပါ။',
    'Lakes & Nature': 'ကန်နှင့် သဘာဝ',
    'Pagodas & Temples': 'ဘုရားနှင့် ကျောင်းများ',
    'Historical Landmarks': 'သမိုင်းဝင် အထင်ကရနေရာများ',
    'Culture & Festivals': 'ယဉ်ကျေးမှုနှင့် ပွဲတော်များ',
    'Education & Civic Places': 'ပညာရေးနှင့် မြို့ပြနေရာများ',
    'Pagoda': 'ဘုရား၊ စေတီများ',
    'Lake & Recreation': 'ကန်နှင့် အပန်းဖြေနေရာများ',
    'Heritage & University': 'အမွေအနှစ်နှင့် တက္ကသိုလ်များ',
    'Market & Landmark': 'ဈေးနှင့် အထင်ကရနေရာများ',
    'Heritage & Landmark': 'အမွေအနှစ်နှင့် အထင်ကရနေရာများ',
    'Lake & Landmark': 'ကန်နှင့် အထင်ကရနေရာများ',
    'Restaurant & Cafe': 'စားသောက်ဆိုင်နှင့် ကော်ဖီဆိုင်များ',
    'Hotel & Stay': 'ဟိုတယ်နှင့် တည်းခိုခန်းများ',
    'Scenic lakeside promenades, causeways, and tranquil water views.': 'ကန်ဘေးလမ်းလျှောက်လမ်းများ၊ တံတားလမ်းနှင့် အေးချမ်းသော ရေကန်မြင်ကွင်းများ။',
    'Sacred Buddhist shrines, ancient stupas, and tranquil courtyards.': 'ဗုဒ္ဓဘာသာ ဘုရားစေတီများနှင့် အေးချမ်းသော ရင်ပြင်များ။',
    'Heritage monuments and civic landmarks across central Meiktila.': 'မိတ္ထီလာမြို့အတွင်းရှိ အမွေအနှစ်နှင့် အထင်ကရနေရာများ။',
    'Browse local culture and event-related entries; confirm dates and details with local organizers.': 'ဒေသခံယဉ်ကျေးမှုနှင့် ပွဲဆိုင်ရာအချက်အလက်များကို ကြည့်ရှုပြီး ရက်စွဲနှင့် အသေးစိတ်ကို ဒေသခံစီစဉ်သူများထံ အတည်ပြုပါ။',
    'Education and civic listings supplied for this guide; current details and locations need confirmation.': 'ဤလမ်းညွှန်အတွက် ပေးထားသော ပညာရေးနှင့် မြို့ပြနေရာစာရင်းများဖြစ်ပြီး လက်ရှိအချက်အလက်နှင့် တည်နေရာများကို အတည်ပြုရန် လိုအပ်သည်။',
    'Discover Meiktila through local photographs and map references.': 'ဒေသခံဓာတ်ပုံများနှင့် မြေပုံညွှန်းများမှတစ်ဆင့် မိတ္ထီလာကို လေ့လာပါ။',
    'Explore': 'လေ့လာရန်',
    'Attractions Directory': 'လည်ပတ်စရာစာရင်း',
    'Nearby Hotels & Dining': 'အနီးအနား တည်းခိုခန်းနှင့် စားသောက်ဆိုင်များ',
    'History & Geography': 'သမိုင်းနှင့် ပထဝီဝင်',
    'About Meiktila': 'မိတ္ထီလာအကြောင်း',
    'Visitor Services': 'ဧည့်သည်ဝန်ဆောင်မှု',
    'Tourism Admin Dashboard': 'ခရီးသွားလုပ်ငန်း စီမံခန့်ခွဲမှု',
    'Lake Teal & Pagoda Gold Design System': 'ကန်ပြာစိမ်းနှင့် ဘုရားရွှေရောင် ဒီဇိုင်း',
    'Local photos, map references, and notes on what still needs local confirmation.': 'ဒေသခံဓာတ်ပုံများ၊ မြေပုံညွှန်းများနှင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည့်အချက်များ။',
    'Photo Listings': 'ဓာတ်ပုံပါ နေရာစာရင်း',
    'Heritage & Origins': 'အမွေအနှစ်နှင့် မူလအစ',
    'Meiktila’s History, Carefully Presented': 'အတည်ပြုချက်ကို ဂရုပြုထားသော မိတ္ထီလာသမိုင်း',
    'Geography & Crossroads': 'ပထဝီဝင်နှင့် လမ်းဆုံမြို့',
    'A Town in Mandalay Region': 'မန္တလေးတိုင်းဒေသကြီးရှိ မြို့တစ်မြို့',
    'Local Lifestyle': 'ဒေသခံတို့၏ နေထိုင်မှုပုံစံ',
    'Local Scenes and Event Notes': 'ဒေသခံမြင်ကွင်းများနှင့် ပွဲအချက်အလက်',
    'Browse All Landmarks': 'အထင်ကရနေရာအားလုံး ကြည့်ရန်',
    'Nearby Hospitality & Transit': 'အနီးအနား တည်းခိုရေးနှင့် သွားလာရေး',
    'Browse a short list of places with map references. Details and operating status should be confirmed with each place before travelling.': 'မြေပုံရင်းမြစ်ပါသော နေရာစာရင်းကို ကြည့်ပါ။ ခရီးမသွားမီ အသေးစိတ်နှင့် လက်ရှိဖွင့်လှစ်မှုကို သက်ဆိုင်ရာနေရာထံ အတည်ပြုပါ။',
    'Business names and address hints were supplied for this guide. Current operation and services have not been independently confirmed.': 'ဤလမ်းညွှန်အတွက် လုပ်ငန်းအမည်များနှင့် လိပ်စာညွှန်းများကို ပေးထားခြင်းဖြစ်သည်။ လက်ရှိလုပ်ငန်းလည်ပတ်မှုနှင့် ဝန်ဆောင်မှုများကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'Wun Zin Bar & Restaurant': 'ဝန်ဇင်း စားသောက်ဆိုင်',
    'Mya Kan Thar Restaurant': 'မြကန်သာ စားသောက်ဆိုင်',
    'Taw Win Nan Hall & Restaurant': 'တော်ဝင်နန်း စားသောက်ဆိုင်',
    'Gold Garden Restaurant': 'Gold Garden စားသောက်ဆိုင်',
    'SYT 105 Restaurant': 'SYT 105 စားသောက်ဆိုင်',
    'Pan Nu Yaung Restaurant': 'ပန်းနုရောင် စားသောက်ဆိုင်',
    'Champion Restaurant': 'ချန်ပီယံ စားသောက်ဆိုင်',
    'The Floral Breeze Hotel': 'The Floral Breeze ဟိုတယ်',
    'Wunzin Hotel': 'ဝန်ဇင်းဟိုတယ်',
    'VRFX+XWF, Meiktila (user-supplied plus code)': 'VRFX+XWF၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Lake View, Meiktila (user-supplied location)': 'Lake View၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'VVP8+78C, Meiktila (user-supplied plus code)': 'VVP8+78C၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Yangon–Mandalay Road, Meiktila (user-supplied location)': 'ရန်ကုန်–မန္တလေးလမ်း၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'RQP9+F59, Meiktila (user-supplied plus code)': 'RQP9+F59၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Meiktila (exact address not confirmed)': 'မိတ္ထီလာ (လိပ်စာအတိအကျ အတည်မပြုရသေးပါ)',
    'All Places': 'အားလုံး',
    'Hotels': 'တည်းခိုခန်းများ',
    'Hotel': 'တည်းခိုခန်း',
    'Restaurants': 'စားသောက်ဆိုင်များ',
    'Restaurant': 'စားသောက်ဆိုင်',
    'Cafes': 'ကော်ဖီဆိုင်များ',
    'Cafe': 'ကော်ဖီဆိုင်',
    'Transit': 'သွားလာရေး',
    'Meiktila Lake View Hotel': 'မိတ္ထီလာကန်မြင် ဟိုတယ်',
    'Meiktila, Mandalay Region': 'မိတ္ထီလာမြို့၊ မန္တလေးတိုင်းဒေသကြီး',
    'Visitor Questions': 'ဧည့်သည်များ၏ မေးခွန်းများ',
    'Contact details for an official tourism desk have not been independently confirmed.': 'တရားဝင်ခရီးသွားသတင်းအချက်အလက်ဌာန၏ ဆက်သွယ်ရန်အချက်အလက်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila Location Reference': 'မိတ္ထီလာမြို့ တည်နေရာညွှန်း',
    'Office hours': 'ရုံးဖွင့်ချိန်',
    'Not verified': 'အတည်မပြုရသေးပါ',
    'No verified public number': 'အတည်ပြုထားသော အများပြည်သူသုံး ဖုန်းနံပါတ်မရှိပါ',
    'This demo stores messages only in this browser; it does not send them to an office. Local messages can be reviewed in the Admin Dashboard.': 'ဤစမ်းသပ်ဝဘ်ဆိုက်သည် စာများကို ဤ browser ထဲတွင်သာ သိမ်းဆည်းပြီး ရုံးသို့ မပို့ပါ။ သိမ်းထားသောစာများကို Admin Dashboard တွင် ကြည့်နိုင်သည်။',
    'Save a Local Message': 'စာတိုကို ဤစက်တွင် သိမ်းရန်',
    'Location': 'တည်နေရာ',
    'Coordinates': 'ကိုဩဒိနိတ်',
    'Desk Hours': 'ဖွင့်ချိန်',
    'Local histories associate the lake with the Bagan period. Confirm dates and details with a reliable local source before publication.': 'ဒေသခံသမိုင်းများတွင် မိတ္ထီလာကန်ကို ပုဂံခေတ်နှင့် ဆက်စပ်ဖော်ပြကြသည်။ မထုတ်ဝေမီ ရက်စွဲနှင့် အသေးစိတ်ကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုပါ။',
    'Construction history and dates for this landmark need confirmation from a reliable local source.': 'ဤနေရာ၏ ဆောက်လုပ်မှုသမိုင်းနှင့် ရက်စွဲများကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historical details for Shwe Myin Tin Pagoda need confirmation from a reliable local source.': 'ရွှေမြင်တင်ဘုရား၏ သမိုင်းအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historical details for Nagarayon Pagoda need confirmation from a reliable local source.': 'နဂါးရုံဘုရား၏ သမိုင်းအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historical details for Dhamma Thukha Pagoda need confirmation from a reliable local source.': 'ဓမ္မသုခဘုရား၏ သမိုင်းအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'The construction date and history of the clock tower need confirmation from a reliable local source.': 'နာရီစင်၏ ဆောက်လုပ်သည့်ရက်စွဲနှင့် သမိုင်းကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Festival dates and history should be confirmed with local organizers before publication.': 'မထုတ်ဝေမီ ပွဲတော်ရက်စွဲနှင့် သမိုင်းကို ဒေသခံစီစဉ်သူများထံ အတည်ပြုပါ။',
    'Map pins are preliminary sample locations. Verify each destination in Google Maps before travelling.': 'မြေပုံပေါ်ရှိ pin များသည် အကြမ်းဖျင်းနမူနာတည်နေရာများသာဖြစ်သည်။ ခရီးမသွားမီ Google Maps တွင် နေရာတစ်ခုချင်းစီကို အတည်ပြုပါ။',
    'Find lakeside hotels, local restaurants, tea & coffee houses, and intercity transport hubs across Meiktila. Verify sample listings and map pins before travelling.': 'မိတ္ထီလာမြို့ရှိ တည်းခိုခန်းများ၊ စားသောက်ဆိုင်များ၊ လက်ဖက်ရည်ဆိုင်များနှင့် ခရီးသွားဂိတ်များကို ရှာပါ။ ခရီးမသွားမီ နမူနာစာရင်းများနှင့် မြေပုံတည်နေရာများကို အတည်ပြုပါ။',
    'Restaurant shown in the owner-provided photo. Confirm its exact address and contact details before publishing.': 'ပိုင်ရှင်ပေးထားသော ဓာတ်ပုံတွင်ပါဝင်သည့် စားသောက်ဆိုင်ဖြစ်သည်။ မထုတ်ဝေမီ လိပ်စာနှင့် ဆက်သွယ်ရန်အချက်အလက်များကို အတည်ပြုပါ။',
    'Vun Zin Restaurant': 'ဝန်ဇင်းစားသောက်ဆိုင်',
    'Boat races at Meiktila Lake': 'မိတ္ထီလာကန် လှေပြိုင်ပွဲ',
    'Local historical accounts connect Meiktila with its lake and the Bagan period. Specific dates and stories should be checked against reliable local records before being presented as fact.': 'ဒေသခံသမိုင်းအဆိုများတွင် မိတ္ထီလာကို ကန်နှင့် ပုဂံခေတ်တို့နှင့် ဆက်စပ်ဖော်ပြကြသည်။ အချက်အလက်အဖြစ် မဖော်ပြမီ ရက်စွဲနှင့် ဇာတ်ကြောင်းများကို ယုံကြည်ရသော ဒေသခံမှတ်တမ်းဖြင့် စစ်ဆေးပါ။',
    'Meiktila is in Mandalay Region and serves as a junction for routes toward Mandalay, Yangon, Bagan, and Shan State. The coordinates shown elsewhere on this site are preliminary city-center references; verify each destination pin before travel.': 'မိတ္ထီလာမြို့သည် မန္တလေးတိုင်းဒေသကြီးတွင် တည်ရှိပြီး မန္တလေး၊ ရန်ကုန်၊ ပုဂံနှင့် ရှမ်းပြည်နယ်သို့ သွားရာလမ်းဆုံတစ်ခုဖြစ်သည်။ ဤဆိုက်တွင် ဖော်ပြထားသော ကိုဩဒိနိတ်များသည် မြို့လယ်အတွက် အကြမ်းဖျင်းသာဖြစ်ပြီး ခရီးမသွားမီ နေရာတစ်ခုချင်းစီ၏ pin ကို အတည်ပြုပါ။',
    'Daily, 8:30 AM – 5:30 PM': 'နေ့စဉ် နံနက် ၈:၃၀ မှ ညနေ ၅:၃၀',
    'All submitted inquiries are saved immediately and can be reviewed or managed inside the': 'ပေးပို့သော မေးမြန်းချက်များကို သိမ်းဆည်းထားပြီး',
    'Admin Dashboard': 'စီမံခန့်ခွဲမှုစာမျက်နှာ',
    'Send an Inquiry': 'မေးမြန်းချက် ရေးရန်',
    'Full Name': 'အမည်အပြည့်အစုံ',
    'Email Address': 'အီးမေးလ်လိပ်စာ',
    'Subject': 'အကြောင်းအရာ',
    'Message': 'စာတို',
    'Your name': 'သင့်အမည်',
    'e.g., Pagoda visiting hours': 'ဥပမာ - ဘုရားဖွင့်ချိန်',
    'Write your question or feedback...': 'မေးခွန်း သို့မဟုတ် အကြံပြုချက် ရေးပါ...',
    'Submit Inquiry': 'မေးမြန်းချက်ပေးပို့ရန်',
    'Search the landmark photo list, filter by category, and view map references where an external source could be matched.': 'အထင်ကရနေရာဓာတ်ပုံစာရင်းကို ရှာဖွေ၊ အမျိုးအစားစစ်ထုတ်ပြီး ပြင်ပမြေပုံရင်းမြစ်နှင့် ကိုက်ညီသည့်နေရာများကို ကြည့်ပါ။',
    'Search Landmarks': 'နေရာများ ရှာရန်',
    'Search by name, history, or address...': 'အမည်၊ သမိုင်း သို့မဟုတ် လိပ်စာဖြင့် ရှာပါ...',
    'Category': 'အမျိုးအစား',
    'All Categories': 'အမျိုးအစားအားလုံး',
    'Reset': 'ပြန်လည်သတ်မှတ်ရန်',
    'Featured': 'အထူးရွေးချယ်ထားသည်',
    'Explore & Map': 'အသေးစိတ်နှင့် မြေပုံ',
    'View Details': 'အသေးစိတ်ကြည့်ရန်',
    'Directions': 'လမ်းညွှန်',
    'Back to Directory': 'စာရင်းသို့ ပြန်ရန်',
    'Back to Home': 'ပင်မစာမျက်နှာသို့ ပြန်ရန်',
    'Back to Map': 'မြေပုံသို့ ပြန်ရန်',
    'Back to Story Tour': 'ခရီးစဉ်သို့ ပြန်ရန်',
    'Overview': 'အကျဉ်းချုပ်',
    'Historical Context': 'သမိုင်းအချက်အလက်',
    'Photo Gallery': 'ဓာတ်ပုံပြခန်း',
    'Select any photograph below to inspect it in full view.': 'ဓာတ်ပုံတစ်ပုံကို ရွေး၍ အကြီးချဲ့ကြည့်ပါ။',
    'Location & Directions': 'တည်နေရာနှင့် လမ်းညွှန်',
    'Latitude': 'လတ္တီတွဒ်',
    'Longitude': 'လောင်ဂျီတွဒ်',
    'Address': 'လိပ်စာ',
    'Use the exact pin coordinates from Google Maps. Confirm existing sample pins before publishing.': 'Google Maps မှ တည်နေရာကိုဩဒိနိတ်အတိအကျ ထည့်ပါ။ လက်ရှိနမူနာတည်နေရာများကို မထုတ်ဝေမီ ပြန်စစ်ပါ။',
    'Showing attractions...': 'လည်ပတ်စရာများကို ဖော်ပြနေသည်...',
    'The iconic freshwater heart of Meiktila with a scenic causeway linking the north and south shores.': 'မိတ္ထီလာမြို့၏ အထင်ကရရေကန်ဖြစ်ပြီး မြောက်ဘက်နှင့် တောင်ဘက်ကမ်းများကို တံတားလမ်းဖြင့် ဆက်သွယ်ထားသည်။',
    'Meiktila Lake defines the geography and rhythm of the city. Divided by a central causeway and bridge, the lake offers sweeping sunset reflections, breezy walking paths, and panoramic views of surrounding pagodas and the peninsula.': 'မိတ္ထီလာကန်သည် မြို့၏ပထဝီဝင်နှင့် နေ့စဉ်ဘဝကို ပုံဖော်ပေးသည်။ ကန်အလယ်တံတားလမ်းနှင့် တံတားကြောင့် ကန်၏နှစ်ဖက်ကို ဆက်သွယ်ထားပြီး ပတ်ဝန်းကျင်မြင်ကွင်းများကို ကြည့်ရှုနိုင်သည်။',
    'Traditionally linked to King Anawrahta of Bagan, who is credited with establishing the irrigation embankment and naming the lake ("Ma Hti La") in the 11th century.': 'ဒေသခံအစဉ်အလာအရ မိတ္ထီလာကန်နှင့် ဆည်ကို ပုဂံခေတ် အနော်ရထာမင်းနှင့် ဆက်စပ်ပြောဆိုကြသည်။ ဤသမိုင်းအချက်အလက်ကို ဒေသခံမှတ်တမ်းများဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Ornate golden royal barge pavilion moored gracefully beside the Meiktila Lake causeway.': 'မိတ္ထီလာကန်တံတားအနီးရှိ ရွှေရောင်ကရဝိတ်ဖောင်၏ မြင်ကွင်း။',
    'Inspired by the mythical Karaweik bird of Burmese tradition, this gleaming lakeside landmark sits near the causeway bridge, offering one of the most photographed waterfront vistas in Meiktila.': 'မြန်မာ့ရိုးရာ ကရဝိတ်ငှက်ပုံစံဖြင့် တည်ဆောက်ထားသော ရွှေရောင်ဖောင်ကို မိတ္ထီလာကန်ဘေးတွင် တွေ့နိုင်သည်။',
    'Constructed as a cultural centerpiece celebrating Myanmar royal rivercraft heritage along the historic reservoir.': 'ဤနေရာ၏ ဆောက်လုပ်သည့်ခုနှစ်နှင့် သမိုင်းအချက်အလက်များကို ဒေသခံမှတ်တမ်းဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Revered lakeside pagoda featuring a serene courtyard, ceremonial bronze bell, and gilded stupa.': 'ကန်ဘေးရှိ ဘုရားနှင့် ငြိမ်းချမ်းသော ရင်ပြင်မြင်ကွင်း။',
    'Perched along the lakeshore, Shwe Myin Tin Pagoda welcomes pilgrims and travelers with cool marble walkways, intricate Myanmar wood carvings, and tranquil prayer halls overlooking the water.': 'ရွှေမြင်တင်ဘုရားသည် မိတ္ထီလာကန်အနီးရှိ ဘုရားတစ်ဆူဖြစ်သည်။ လာရောက်သူများသည် ဘုရားဝင်းနှင့် အနီးပတ်ဝန်းကျင်ကို လေ့လာနိုင်သည်။',
    'An enduring spiritual anchor of Meiktila with centuries of local devotion and royal patronage associated with the Bagan-era lake legends.': 'ရွှေမြင်တင်ဘုရား၏ သမိုင်းနှင့် စတင်တည်ထောင်သည့်ကာလကို ဒေသခံသမိုင်းမှတ်တမ်းများဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Distinctive sanctuary renowned for its serene Buddha image sheltered by the Naga serpent hood.': 'နဂါးရုံအတွင်းရှိ ဗုဒ္ဓရုပ်ပွားတော်နှင့် ဘုရားဝင်းကို လေ့လာပါ။',
    'Nagarayon Pagoda stands out for its calm architectural symmetry and richly decorated interior shrine, where visitors gather for quiet meditation and evening lamp offerings.': 'နဂါးရုံဘုရား၏ အပြင်ပိုင်းနှင့် အတွင်းပိုင်းကို ဓာတ်ပုံများမှတစ်ဆင့် လေ့လာနိုင်သည်။',
    'Models classical Myanmar Nagarayon iconography symbolizing protection, harmony, and spiritual resilience.': 'ဘုရား၏ သမိုင်းနှင့် အချက်အလက်များကို ဒေသခံအရင်းအမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Welcoming temple complex notable for its ornate entrance archway and peaceful monastic grounds.': 'တန်ဆာဆင်ထားသော မုခ်ဦးနှင့် ဘုရားဝင်းကို လေ့လာပါ။',
    'Located within easy reach of central Meiktila, Shwe Su Pan Dhamma Thukha Pagoda features a striking traditional archway, shaded courtyards, and vibrant local merit-making traditions.': 'ဓမ္မသုခဘုရား၏ မုခ်ဦးနှင့် ဘုရားဝင်းမြင်ကွင်းကို ဓာတ်ပုံမှတစ်ဆင့် လေ့လာနိုင်သည်။',
    'Supported by generations of local devotees as a community center for Dhamma study and seasonal alms-giving ceremonies.': 'ဘုရား၏ သမိုင်းအချက်အလက်များကို ဒေသခံအရင်းအမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historic town-center clock tower serving as Meiktila’s recognizable civic crossroads.': 'မိတ္ထီလာမြို့လယ်ရှိ နာရီစင်၏ မြင်ကွင်း။',
    'Standing proudly at the heart of the city’s commercial avenues, the Meiktila Clock Tower is a beloved orientation point surrounded by traditional teahouses, markets, and everyday street life.': 'မိတ္ထီလာနာရီစင်သည် မြို့၏ အထင်ကရနေရာတစ်ခုဖြစ်သည်။',
    'Erected in the mid-20th century as a civic monument, the tower has marked daily life and town gatherings for generations.': 'နာရီစင် စတင်တည်ဆောက်သည့်နှစ်ကို ဒေသခံမှတ်တမ်းဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Vibrant seasonal lakeside carnival illuminated with ferris wheels, street snacks, and local crafts.': 'မိတ္ထီလာကန်တံတားလမ်း ညအချိန်နှင့် ပွဲတော်အလင်းရောင်များ။',
    'During pagoda festival seasons, the Meiktila Lake causeway transforms into a lively evening promenade filled with colorful lights, traditional stage performances, local delicacies, and family rides.': 'ညအချိန် ကန်တံတားလမ်းနှင့် ပွဲတော်မြင်ကွင်းများကို ဓာတ်ပုံမှတစ်ဆင့် လေ့လာနိုင်သည်။',
    'A cherished annual civic tradition uniting nearby villages and townspeople around the lakeside.': 'ပွဲတော်ကျင်းပသည့်ကာလနှင့် သမိုင်းကို ဒေသခံအရင်းအမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Meiktila’s identity has been shaped for nearly a millennium by its great reservoir. According to regional chronicles, King Anawrahta of the Bagan Dynasty ordered the restoration of the lake’s embankment in the 11th century to sustain agriculture across the dry central plains.': 'မိတ္ထီလာ၏ သမိုင်းနှင့် ကန်ဆည်တည်ဆောက်မှုဆိုင်ရာ မှတ်တမ်းများကို ဒေသခံမှတ်တမ်းများနှင့် နှိုင်းယှဉ်အတည်ပြုရန် လိုအပ်သည်။',
    'Over the centuries, sacred pagodas such as Shwe Myin Tin and Nagarayon grew along the shoreline and nearby quarters, anchoring community life around seasonal merit-making and lakeside gatherings.': 'မိတ္ထီလာကန်နှင့် ပတ်ဝန်းကျင်ရပ်ကွက်များတွင် ဘုရားများနှင့် ဒေသခံလူမှုဘဝတို့ ဆက်နွယ်နေသည်။ ဘုရားတစ်ဆူချင်းစီ၏ သမိုင်းကို သီးခြားအတည်ပြုရန် လိုအပ်သည်။',
    'Positioned at 20.8768° N, 95.8585° E in Mandalay Region, Meiktila serves as a major junction connecting routes toward Mandalay, Yangon, Bagan, and Shan State.': 'မိတ္ထီလာမြို့သည် မန္တလေးတိုင်းဒေသကြီးတွင် တည်ရှိပြီး မြို့တည်နေရာကိုဩဒိနိတ်ကို မြေပုံမှ အတည်ပြုနိုင်ပါသည်။',
    'The city wraps around the north and south basins of Meiktila Lake, joined by the central causeway and bridge. Downtown avenues converge near the Meiktila Clock Tower, where bustling markets meet quiet neighborhood streets.': 'မိတ္ထီလာမြို့၏ အဓိကနေရာများသည် မိတ္ထီလာကန်နှင့် မြို့လယ်တစ်ဝိုက်တွင် တည်ရှိသည်။',
    'Mornings in Meiktila begin early with traditional teahouses, market stalls, and serene pagoda visits before midday warmth settles in. By late afternoon, cool breezes sweep across the lake causeway as residents gather to walk, share street snacks, and watch sunset reflections over the water.': 'မိတ္ထီလာမြို့၏ နေ့စဉ်ဘဝတွင် ဈေးများ၊ လက်ဖက်ရည်ဆိုင်များနှင့် ကန်ဘေးလမ်းလျှောက်ခြင်းတို့ ပါဝင်သည်။',
    'During festival seasons, the causeway comes alive with illuminated ferris wheels, music, and regional crafts—capturing the welcoming spirit of Upper Myanmar.': 'ပွဲတော်ကာလတွင် ကန်တံတားလမ်း၌ အလင်းရောင်များနှင့် ဒေသခံလှုပ်ရှားမှုများကို တွေ့မြင်နိုင်သည်။',
    'Get Google Maps Directions': 'Google Maps လမ်းညွှန်ဖွင့်ရန်',
    'Approximate pin from supplied place list; exact entrance is not verified.': 'ပေးထားသော နေရာစာရင်းမှ ယူထားသည့် အကြမ်းဖျင်း pin ဖြစ်ပြီး ဝင်ပေါက်အတိအကျကို အတည်မပြုရသေးပါ။',
    'Open approximate pin in Google Maps': 'အကြမ်းဖျင်း pin ကို Google Maps တွင် ဖွင့်ရန်',
    'Search this named place in Google Maps': 'ဤနေရာအမည်ဖြင့် Google Maps တွင် ရှာရန်',
    'Gallery Preview': 'ဓာတ်ပုံကြည့်ရန်',
    'Administrator Sign In': 'စီမံခန့်ခွဲသူ ဝင်ရောက်ရန်',
    'Username': 'အသုံးပြုသူအမည်',
    'Password': 'စကားဝှက်',
    'Enter password': 'စကားဝှက်ထည့်ပါ',
    'Sign In to Dashboard': 'စီမံခန့်ခွဲမှုသို့ ဝင်ရန်',
    'Invalid credentials. Please check your username and password.': 'ဝင်ရောက်မှု မအောင်မြင်ပါ။ အသုံးပြုသူအမည်နှင့် စကားဝှက်ကို စစ်ဆေးပါ။',
    'Create your private admin password on this device.': 'ဤစက်တွင် အသုံးပြုမည့် စီမံခန့်ခွဲသူ စကားဝှက်ကို သတ်မှတ်ပါ။',
    'Create Admin Account': 'စီမံခန့်ခွဲသူအကောင့် ဖန်တီးရန်',
    'Confirm Password': 'စကားဝှက် အတည်ပြုပါ',
    'Passwords do not match.': 'စကားဝှက်များ မတူညီပါ။',
    'Password must be at least 10 characters.': 'စကားဝှက်သည် အနည်းဆုံး စာလုံး ၁၀ လုံး ရှိရပါမည်။',
    'An admin account is already set up in this browser.': 'ဤ browser တွင် စီမံခန့်ခွဲသူအကောင့် သတ်မှတ်ပြီးဖြစ်သည်။',
    'Admin account created on this device.': 'ဤစက်တွင် စီမံခန့်ခွဲသူအကောင့် ဖန်တီးပြီးပါပြီ။',
    'Interactive Map Unavailable Offline': 'အင်တာနက်မရှိသဖြင့် အပြန်အလှန်မြေပုံ မရနိုင်ပါ',
    'Use Google Maps search below to find this place.': 'အောက်ပါ Google Maps ရှာဖွေမှုမှတစ်ဆင့် နေရာကို ရှာဖွေပါ။',
    'Attraction Not Found': 'လည်ပတ်စရာ မတွေ့ရှိပါ',
    'The requested landmark could not be located in the directory.': 'တောင်းဆိုထားသောနေရာကို စာရင်းတွင် မတွေ့ပါ။',
    'No attractions matched your filter': 'ရွေးချယ်မှုနှင့် ကိုက်ညီသောနေရာ မရှိပါ',
    'Try clearing your search keyword or switching back to all categories.': 'ရှာဖွေမှုစာသားကိုဖျက်ပါ သို့မဟုတ် အမျိုးအစားအားလုံးကို ရွေးပါ။',
    'Show All Attractions': 'လည်ပတ်စရာအားလုံး ပြရန်',
    'No attractions found': 'လည်ပတ်စရာစာရင်း မရှိပါ',
    'No places found': 'နေရာ မတွေ့ပါ',
    'Search for a destination and open its details to see the map pin.': 'သွားလိုသောနေရာကို ရှာပြီး အသေးစိတ်ဖွင့်ပါက မြေပုံတည်နေရာကို ကြည့်နိုင်ပါသည်။',
    'Showing all': 'အားလုံးကို ပြနေသည်',
    'attractions': 'နေရာများ',
    'Meiktila Lake & Causeway': 'မိတ္ထီလာကန်နှင့် တံတားလမ်း',
    'Golden Karaweik Barge Landmark': 'ရွှေကရဝိတ်ဖောင် အထင်ကရနေရာ',
    'Shwe Myin Tin Pagoda': 'မဟာဓမ္မရာဇိက ရွှေမြင်တင်စေတီတော်',
    'Nagarayon Pagoda': 'နဂါးရုံဘုရား',
    'Shwe Su Pan Dhamma Thukha Pagoda': 'ရွှေစုပန် ဓမ္မသုခဘုရား',
    'Meiktila Clock Tower': 'မိတ္ထီလာနာရီစင်',
    'Meiktila Lake Night-time Scene': 'မိတ္ထီလာကန် ညမြင်ကွင်း',
    'Phaung Taw Oo Pagoda (Karaweik)': 'ဖောင်တော်ဦးစေတီတော် (ကရဝိတ်ဖောင်တော်)',
    'Dhamma Thukha Shwezigon Pagoda': 'ဓမ္မသုခရွှေစည်းခုံစေတီတော်',
    'Antaku Yay Lal Pagoda': 'အန္တကူရေလယ်ဘုရား',
    'Mondaing Brick Monastery': 'မုန်တိုင်ရှေးဟောင်းအုတ်ကျောင်း',
    'Shwe Saw Lu Pagoda': 'ရွှေစောလူးဘုရား',
    'General Aung San Park': 'ဗိုလ်ချုပ်အောင်ဆန်းပန်းခြံ',
    'Meiktila Lake Causeway Bridge': 'မိတ္ထီလာကန်ပေါင်တံတား',
    'Mondaing Dam': 'မုန်တိုင်ဆည်',
    'Meiktila University': 'မိတ္ထီလာတက္ကသိုလ်',
    'Meiktila University of Economics': 'မိတ္ထီလာစီးပွားရေးတက္ကသိုလ်',
    'Myanmar Aerospace Engineering University (MAEU)': 'မြန်မာနိုင်ငံလေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ် (MAEU)',
    'A lake-side place name and festival details supplied for this guide; verify the site and current schedule locally.': 'ဤလမ်းညွှန်အတွက် ပေးထားသော ကန်ဘေးနေရာအမည်နှင့် ပွဲအချက်အလက်များဖြစ်သည်။ နေရာနှင့် လက်ရှိအစီအစဉ်ကို ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'A pagoda name supplied for this guide; the official name and photo match need local confirmation.': 'ဤလမ်းညွှန်အတွက် ပေးထားသော ဘုရားအမည်ဖြစ်ပြီး တရားဝင်အမည်နှင့် ဓာတ်ပုံကိုက်ညီမှုကို ဒေသတွင်းတွင် အတည်ပြုရန် လိုအပ်သည်။',
    'Listed from supplied information; exact location and visitor access need confirmation.': 'ပေးထားသော အချက်အလက်အရ ထည့်သွင်းထားပြီး တည်နေရာအတိအကျနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို အတည်ပြုရန် လိုအပ်သည်။',
    'Listed from supplied information; campus location and visitor access need confirmation.': 'ပေးထားသော အချက်အလက်အရ ထည့်သွင်းထားပြီး ကျောင်းဝင်းတည်နေရာနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို အတည်ပြုရန် လိုအပ်သည်။',
    'Historical claims and current location details have not been independently confirmed.': 'သမိုင်းဆိုင်ရာအဆိုများနှင့် လက်ရှိတည်နေရာအသေးစိတ်များကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'The supplied list and the Burmese Wikipedia article give differing accounts of the lake’s age. Its chronology has not been independently confirmed.': 'ပေးထားသောစာရင်းနှင့် မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ကန်၏သက်တမ်းနှင့်ပတ်သက်၍ မတူညီသောအဆိုများရှိသည်။ ကန်သမိုင်းကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'The historical claims and tank display mentioned in the supplied list need local confirmation.': 'ပေးထားသောစာရင်းတွင် ပါရှိသော သမိုင်းအဆိုများနှင့် တင့်ကားပြသထားမှုကို ဒေသတွင်းတွင် အတည်ပြုရန် လိုအပ်သည်။',
    'The supplied list identifies this place as Phaung Taw Oo (Karaweik) and reports a Tawthalin festival and boat races. The photo-to-site match, event dates, and visitor access are not independently confirmed.': 'ပေးထားသောစာရင်းတွင် ဤနေရာကို ဖောင်တော်ဦး (ကရဝိတ်) ဟု ဖော်ပြပြီး တော်သလင်းပွဲနှင့် လှေပြိုင်ပွဲရှိကြောင်း ဆိုထားသည်။ ဓာတ်ပုံနှင့်နေရာ ကိုက်ညီမှု၊ ပွဲရက်စွဲနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list gives the plus code VVH2+7W8 and mentions an old World War II tank in the temple grounds. Neither the location match nor the tank’s presence and visitor access has been independently confirmed.': 'ပေးထားသောစာရင်းတွင် VVH2+7W8 Plus Code နှင့် ဘုရားဝင်းအတွင်း ဒုတိယကမ္ဘာစစ်လက်ကျန် တင့်ကားဟောင်းရှိကြောင်း ဖော်ပြထားသည်။ တည်နေရာကိုက်ညီမှု၊ တင့်ကားရှိမှုနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list calls this Dhamma Thukha Shwezigon Pagoda, while the provided photo was previously labelled Shwe Su Pan Dhamma Thukha. The identity and exact location have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ဤနေရာကို ဓမ္မသုခရွှေစည်းခုံဟု ခေါ်ထားသော်လည်း ဓာတ်ပုံကို ယခင်က ရွှေစုပန်ဓမ္မသုခဟု အမည်တပ်ထားသည်။ နေရာ၏ အမည်နှင့် တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list identifies Antaku Yay Lal Pagoda as being on an island in Meiktila Lake. Its precise location and public access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် အန္တကူရေလယ်ဘုရားသည် မိတ္ထီလာကန်ရှိ ကျွန်းပေါ်တွင် တည်ရှိသည်ဟု ဖော်ပြထားသည်။ တည်နေရာအတိအကျနှင့် အများပြည်သူဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list describes a historic brick monastery in Mondaing Village. Its age, architectural details, exact location, and visitor access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် မုန်တိုင်ကျေးရွာရှိ ရှေးဟောင်းအုတ်ကျောင်းဟု ဖော်ပြထားသည်။ သက်တမ်း၊ ဗိသုကာအသေးစိတ်၊ တည်နေရာအတိအကျနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list identifies Shwe Saw Lu as a historic pagoda in the Meiktila area. Its official name, history, exact location, and visitor access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ရွှေစောလူးကို မိတ္ထီလာဒေသရှိ ရှေးဟောင်းဘုရားဟု ဖော်ပြထားသည်။ တရားဝင်အမည်၊ သမိုင်း၊ တည်နေရာအတိအကျနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list names General Aung San Park as a place for recreation. Its exact entrance, facilities, and current public access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ဗိုလ်ချုပ်အောင်ဆန်းပန်းခြံကို အပန်းဖြေနေရာအဖြစ် ဖော်ပြထားသည်။ ဝင်ပေါက်အတိအကျ၊ အဆောက်အအုံများနှင့် လက်ရှိအများပြည်သူဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list describes a causeway between lake areas and mentions sunset views. The bridge alignment, public access, and visitor viewpoint have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ကန်အပိုင်းများကြားရှိ တံတားလမ်းနှင့် နေဝင်ချိန်မြင်ကွင်းကို ဖော်ပြထားသည်။ တံတားလမ်းကြောင်း၊ အများပြည်သူဝင်ရောက်နိုင်မှုနှင့် ကြည့်ရှုရာနေရာတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list names Mondaing Dam as a nearby recreation area. Its exact map location, facilities, and visitor access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် မုန်တိုင်ဆည်ကို အနီးအနားအပန်းဖြေနေရာအဖြစ် ဖော်ပြထားသည်။ မြေပုံတည်နေရာအတိအကျ၊ အဆောက်အအုံများနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila University is named in the supplied list and the Burmese Wikipedia article. Its current campus location, status, and visitor access have not been independently confirmed for this guide.': 'မိတ္ထီလာတက္ကသိုလ်ကို ပေးထားသောစာရင်းနှင့် မြန်မာဝီကიპီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသည်။ လက်ရှိကျောင်းဝင်းတည်နေရာ၊ အခြေအနေနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို ဤလမ်းညွှန်အတွက် သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila University of Economics is named in the supplied list and the Burmese Wikipedia article. Its current campus location, status, and visitor access have not been independently confirmed for this guide.': 'မိတ္ထီလာစီးပွားရေးတက္ကသိုလ်ကို ပေးထားသောစာရင်းနှင့် မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသည်။ လက်ရှိကျောင်းဝင်းတည်နေရာ၊ အခြေအနေနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို ဤလမ်းညွှန်အတွက် သီးခြားအတည်မပြုရသေးပါ။',
    'Myanmar Aerospace Engineering University is named in the supplied list and the Burmese Wikipedia article. Its current campus location, status, and visitor access have not been independently confirmed for this guide.': 'မြန်မာနိုင်ငံလေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ်ကို ပေးထားသောစာရင်းနှင့် မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသည်။ လက်ရှိကျောင်းဝင်းတည်နေရာ၊ အခြေအနေနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို ဤလမ်းညွှန်အတွက် သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila Lake island (user-supplied location)': 'မိတ္ထီလာကန်ကျွန်း (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'Meiktila Lake area, Meiktila, Mandalay Region': 'မိတ္ထီလာကန်ဧရိယာ၊ မိတ္ထီလာ၊ မန္တလေးတိုင်းဒေသကြီး',
    'Meiktila Lake (location hint supplied; exact pin unverified)': 'မိတ္ထီလာကန် (တည်နေရာညွှန်း ပေးထားသော်လည်း pin အတိအကျ အတည်မပြုရသေးပါ)',
    'VVH2+7W8, Meiktila (user-supplied plus code)': 'VVH2+7W8၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Meiktila Lake area (event location unverified)': 'မိတ္ထီလာကန်ဧရိယာ (ပွဲတည်နေရာ အတည်မပြုရသေးပါ)',
    'Mondaing Village, Meiktila (user-supplied location)': 'မုန်တိုင်ကျေးရွာ၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'Meiktila (exact location not confirmed)': 'မိတ္ထီလာ (တည်နေရာအတိအကျ အတည်မပြုရသေးပါ)',
    'Meiktila Lake (exact visitor point not confirmed)': 'မိတ္ထီလာကန် (ဧည့်သည်သွားရောက်မည့်နေရာအတိအကျ အတည်မပြုရသေးပါ)',
    'Mondaing, Meiktila (user-supplied location)': 'မုန်တိုင်၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'Meiktila (campus pin not confirmed)': 'မိတ္ထီလာ (ကျောင်းဝင်း pin အတည်မပြုရသေးပါ)',
    'No independently verified visitor pin is available for this site.': 'ဤနေရာအတွက် သီးခြားအတည်ပြုထားသော ဧည့်သည်သွားရောက်ရန် pin မရှိပါ။',
    'No independently verified campus pin is available.': 'သီးခြားအတည်ပြုထားသော ကျောင်းဝင်း pin မရှိပါ။',
    'The pin follows an OpenStreetMap pagoda feature; the supplied plus code VVC9+R7F has not been independently matched to it.': 'pin သည် OpenStreetMap ရှိ ဘုရားတည်နေရာကို ညွှန်းထားပြီး ပေးထားသော VVC9+R7F Plus Code နှင့် ကိုက်ညီမှုကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'The lake is mapped as an area; an exact visitor entrance or causeway pin has not been verified.': 'ကန်ကို ဧရိယာအဖြစ် မြေပုံတွင် ဖော်ပြထားသော်လည်း ဧည့်သည်ဝင်ပေါက် သို့မဟုတ် တံတားလမ်း pin အတိအကျကို အတည်မပြုရသေးပါ။',
    'The lake is mapped as an area; no verified causeway or visitor-entrance pin is available.': 'ကန်ကို ဧရိယာအဖြစ် မြေပုံတွင် ဖော်ပြထားပြီး အတည်ပြုထားသော တံတားလမ်း သို့မဟုတ် ဧည့်သည်ဝင်ပေါက် pin မရှိပါ။',
    'Barge-shaped structure shown in supplied photographs; site name unverified': 'ပေးထားသောဓာတ်ပုံများတွင် ဖော်ပြထားသော ဖောင်ပုံစံအဆောက်အအုံ၊ နေရာအမည် အတည်မပြုရသေးပါ',
    'Lake causeway and barge-shaped structure; exact site unverified': 'ကန်တံတားလမ်းနှင့် ဖောင်ပုံစံအဆောက်အအုံ၊ နေရာအတိအကျ အတည်မပြုရသေးပါ',
    'Pagoda gateway shown in supplied photograph; official name unverified': 'ပေးထားသောဓာတ်ပုံတွင် ဖော်ပြထားသော ဘုရားမုခ်ဦး၊ တရားဝင်အမည် အတည်မပြုရသေးပါ',
    'Boat-race scene from supplied photographs; date unverified': 'ပေးထားသောဓာတ်ပုံများမှ လှေပြိုင်ပွဲမြင်ကွင်း၊ ရက်စွဲ အတည်မပြုရသေးပါ',
    'Morning light across Meiktila Lake Causeway': 'မိတ္ထီလာကန်တံတားလမ်းပေါ်ရှိ နံနက်ခင်းအလင်းရောင်',
    'Aerial view of Meiktila Lake and central peninsula': 'မိတ္ထီလာကန်နှင့် အလယ်ကျွန်းဆွယ်၏ အပေါ်စီးမြင်ကွင်း',
    'Pagoda and causeway over Meiktila Lake': 'မိတ္ထီလာကန်ပေါ်ရှိ ဘုရားနှင့် တံတားလမ်း',
    'Shwe Myin Tin Pagoda courtyard and ceremonial bell': 'ရွှေမြင်တင်ဘုရားဝင်းနှင့် အခမ်းအနားသုံးခေါင်းလောင်း',
    'Nagarayon Pagoda exterior façade': 'နဂါးရုံဘုရား၏ အပြင်ဘက်မျက်နှာစာ',
    'Serene interior shrine of Nagarayon Pagoda': 'နဂါးရုံဘုရားအတွင်းရှိ ငြိမ်းချမ်းသော နတ်ကွန်း',
    'Meiktila Clock Tower at downtown crossroads': 'မြို့လယ်လမ်းဆုံရှိ မိတ္ထီလာနာရီစင်',
    'Night-time lake scene; event and date unverified': 'ကန်ဘေးညမြင်ကွင်း၊ ပွဲနှင့်ရက်စွဲ အတည်မပြုရသေးပါ',
    'Historical notes are currently being curated for this site.': 'ဤနေရာ၏ သမိုင်းအချက်အလက်များကို စိစစ်စုဆောင်းနေဆဲဖြစ်သည်။',
    'Coordinates:': 'တည်နေရာကိုဩဒိနိတ်:',
    'Home Highlights': 'မိတ္ထီလာမှ ဓာတ်ပုံများ',
    'Explore Meiktila through photographs from this collection.': 'ဤစုစည်းမှုမှ ဓာတ်ပုံများဖြင့် မိတ္ထီလာကို လေ့လာပါ။',
    'Meiktila Lake Causeway': 'မိတ္ထီလာကန်တံတားလမ်း',
    'Karaweik Barge': 'ကရဝိတ်ဖောင်',
    'Pagoda and causeway over the lake': 'ကန်လယ်ဘုရားနှင့် တံတားလမ်း',
    'Shwe Myin Tin lakeside pagoda': 'ကန်လယ် ရွှေမြင်တင်စေတီ',
    'Night festival at the causeway': 'တံတားလမ်းပေါ် ညပွဲတော်',
    'Please enter a valid email address.': 'မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပါ။',
    'Please complete all required fields.': 'လိုအပ်သောအချက်အလက်များ ဖြည့်ပါ။',
    'Thank you! Your inquiry has been received.': 'ကျေးဇူးတင်ပါသည်။ သင့်မေးမြန်းချက်ကို လက်ခံရရှိပါပြီ။',
    'The lake area is mapped; an exact visitor entrance or causeway pin has not been verified.': 'ကန်ဧရိယာကို မြေပုံတွင် ဖော်ပြထားသော်လည်း ဧည့်သည်ဝင်ပေါက် သို့မဟုတ် တံတားလမ်း pin အတိအကျကို အတည်မပြုရသေးပါ။',
    'Exact location and official landmark name have not been independently confirmed.': 'တည်နေရာအတိအကျနှင့် တရားဝင်နေရာအမည်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Exact location and official name have not been independently confirmed.': 'တည်နေရာအတိအကျနှင့် တရားဝင်အမည်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Exact location and event details have not been independently confirmed.': 'တည်နေရာအတိအကျနှင့် ပွဲအချက်အလက်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Event dates and exact location have not been independently confirmed.': 'ပွဲရက်စွဲနှင့် တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'No independently verified historical source has been added for the lake. Local stories and dates should be confirmed with reliable local records.': 'ကန်အကြောင်း သီးခြားအတည်ပြုထားသော သမိုင်းရင်းမြစ် မထည့်ရသေးပါ။ ဒေသခံဇာတ်ကြောင်းနှင့် ရက်စွဲများကို ယုံကြည်ရသော ဒေသခံမှတ်တမ်းဖြင့် အတည်ပြုပါ။',
    'A golden barge-shaped structure shown in the supplied Meiktila photo collection.': 'ပေးထားသော မိတ္ထီလာဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသော ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံ။',
    'The submitted photographs show a golden barge-shaped structure by the lake. Its official name, exact location, and history have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံများတွင် ကန်ဘေးရှိ ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံကို ပြထားသည်။ တရားဝင်အမည်၊ တည်နေရာအတိအကျနှင့် သမိုင်းကို သီးခြားအတည်မပြုရသေးပါ။',
    'A pagoda identified as Shwe Myin Tin in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေမြင်တင်ဟု ဖော်ပြထားသော ဘုရား။',
    'OpenStreetMap records a pagoda named ရွှေမြင်တင်စေတီ in Meiktila. The map pin below follows that mapped feature; confirm locally that it is the same site shown in the supplied photographs.': 'OpenStreetMap တွင် မိတ္ထီလာရှိ ရွှေမြင်တင်စေတီအမည်ရှိ ဘုရားကို မှတ်တမ်းတင်ထားသည်။ အောက်ပါ pin သည် ထိုမြေပုံနေရာကို ညွှန်းထားပြီး ဓာတ်ပုံထဲရှိနေရာနှင့် တူညီကြောင်း ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'NH12, Meiktila, Mandalay Region': 'NH12 လမ်း၊ မိတ္ထီလာ၊ မန္တလေးတိုင်းဒေသကြီး',
    'Coordinate is from the OpenStreetMap feature named ရွှေမြင်တင်စေတီ; verify the photo-to-place match locally.': 'ကိုဩဒိနိတ်သည် OpenStreetMap ရှိ ရွှေမြင်တင်စေတီနေရာမှ ရယူထားခြင်းဖြစ်ပြီး ဓာတ်ပုံနှင့် တူညီကြောင်း ဒေသတွင်းတွင် စစ်ဆေးပါ။',
    'A pagoda identified as Nagarayon in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် နဂါးရုံဟု ဖော်ပြထားသော ဘုရား။',
    'The supplied photographs are labelled Nagarayon Pagoda. Its official name and exact map location have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံများကို နဂါးရုံဘုရားဟု အမည်တပ်ထားသည်။ တရားဝင်အမည်နှင့် မြေပုံတည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'A temple identified as Shwe Su Pan Dhamma Thukha in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေစုပန် ဓမ္မသုခဟု ဖော်ပြထားသော ဘုရား။',
    'The supplied photograph is labelled Shwe Su Pan Dhamma Thukha Pagoda. Its official name and exact map location have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံကို ရွှေစုပန် ဓမ္မသုခဘုရားဟု အမည်တပ်ထားသည်။ တရားဝင်အမည်နှင့် မြေပုံတည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied photograph shows a night-time scene by the lake. The event name, schedule, and exact location have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံတွင် ကန်ဘေး ညအချိန်မြင်ကွင်းကို ပြထားသည်။ ပွဲအမည်၊ အချိန်ဇယားနှင့် တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila Lake area (exact address unverified)': 'မိတ္ထီလာကန်ဧရိယာ (လိပ်စာအတိအကျ အတည်မပြုရသေးပါ)',
    'Meiktila (exact address unverified)': 'မိတ္ထီလာ (လိပ်စာအတိအကျ အတည်မပြုရသေးပါ)',
    'The construction date and history of the clock tower need confirmation from a reliable local source.': 'နာရီစင်၏ ဆောက်လုပ်သည့်ရက်စွဲနှင့် သမိုင်းကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Clock tower mapped on NH12 in Meiktila.': 'မိတ္ထီလာ NH12 လမ်းပေါ်ရှိ မြေပုံတွင် မှတ်သားထားသော နာရီစင်။',
    'OpenStreetMap identifies a clock tower on NH12 in Meiktila. The coordinates below point to that mapped tower.': 'OpenStreetMap တွင် မိတ္ထီလာ NH12 လမ်းပေါ်ရှိ နာရီစင်ကို မှတ်သားထားသည်။ အောက်ပါကိုဩဒိနိတ်သည် ထိုနာရီစင်ကို ညွှန်းသည်။',
    'Coordinate is from the clock tower feature mapped on OpenStreetMap.': 'ကိုဩဒိနိတ်သည် OpenStreetMap တွင် မှတ်သားထားသော နာရီစင်နေရာမှ ရယူထားသည်။',
    'Shown in the supplied photo collection. Business address and map pin have not been independently confirmed.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသည်။ လုပ်ငန်းလိပ်စာနှင့် မြေပုံ pin ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Listed as a hotel in OpenStreetMap. Confirm that it is open and verify services before booking.': 'OpenStreetMap တွင် ဟိုတယ်အဖြစ် ဖော်ပြထားသည်။ ကြိုတင်မှာယူခြင်းမပြုမီ လက်ရှိဖွင့်လှစ်မှုနှင့် ဝန်ဆောင်မှုများကို အတည်ပြုပါ။',
    'NH26, Pauk Chaung Quarter, Meiktila': 'NH26 လမ်း၊ ပေါက်ချောင်းရပ်ကွက်၊ မိတ္ထီလာ',
    'OpenStreetMap lists a bus terminal on NH12. Confirm current routes and schedules locally.': 'OpenStreetMap တွင် NH12 လမ်းရှိ ကားဂိတ်ကို ဖော်ပြထားသည်။ လက်ရှိခရီးစဉ်နှင့် အချိန်ဇယားကို ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'Kyi Taw Kone Quarter, Meiktila': 'ကြီးတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာ',
    'Search this name in Google Maps': 'ဤအမည်ကို Google Maps တွင် ရှာရန်',
    'Search Google Maps': 'Google Maps တွင် ရှာရန်',
    'Directions': 'လမ်းညွှန်',
    'Location source: OpenStreetMap': 'တည်နေရာရင်းမြစ်: OpenStreetMap',
    'Exact location not independently confirmed.': 'တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'No verified GPS pin is available for this place.': 'ဤနေရာအတွက် အတည်ပြုထားသော GPS pin မရှိပါ။',
    'Coordinates are from the supplied place list; the map source is not verified.': 'ကိုဩဒိနိတ်များကို ပေးထားသော နေရာစာရင်းမှ ယူထားပြီး မြေပုံရင်းမြစ်ကို အတည်မပြုရသေးပါ။',
    'Map area shown; exact visitor coordinates are not available.': 'မြေပုံဧရိယာကိုသာ ဖော်ပြထားပြီး ဧည့်သည်ဝင်ရောက်ရာ ကိုဩဒိနိတ်အတိအကျ မရရှိသေးပါ။',
    'Location reference is from the supplied map screenshot; numeric GPS coordinates are not stored.': 'ပေးထားသောမြေပုံ screenshot မှ တည်နေရာကို ကိုးကားထားပြီး GPS ကိုဩဒိနိတ်ကို ဂဏန်းဖြင့် မသိမ်းဆည်းထားပါ။',
    'The supplied plus code and map screenshot identify the location; numeric GPS coordinates are not stored.': 'ပေးထားသော Plus Code နှင့် မြေပုံ screenshot တို့က တည်နေရာကို ဖော်ပြထားပြီး GPS ကိုဩဒိနိတ်ကို ဂဏန်းဖြင့် မသိမ်းဆည်းထားပါ။',
    'The lake area is mapped, but the causeway visitor point is not verified.': 'ကန်ဧရိယာကို မြေပုံတွင် ဖော်ပြထားသော်လည်း တံတားလမ်း၏ ဧည့်သည်ဝင်ရာနေရာကို အတည်မပြုရသေးပါ။',
    'Office hours': 'ရုံးဖွင့်ချိန်',
    'City map reference': 'မြို့တည်နေရာမြေပုံညွှန်း',
    'OpenStreetMap source': 'OpenStreetMap ရင်းမြစ်',
    'Messages saved in this browser only; not sent to an office.': 'စာများကို ဤ browser ထဲတွင်သာ သိမ်းထားပြီး ရုံးသို့ မပို့ပါ။',
    'A City Beside Meiktila Lake': 'မိတ္ထီလာကန်ဘေးရှိ မြို့တစ်မြို့',
    'View of Meiktila Lake': 'မိတ္ထီလာကန်မြင်ကွင်း',
    'Meiktila is in central Myanmar, in Mandalay Region, beside Meiktila Lake. The Burmese Wikipedia article describes it as the administrative seat of Meiktila District and Township and as a junction for routes toward Yangon–Mandalay, Bagan–Taunggyi, and Myingyan. Current routes and travel conditions have not been verified for this guide.': 'မိတ္ထီလာသည် မြန်မာနိုင်ငံအလယ်ပိုင်း၊ မန္တလေးတိုင်းဒေသကြီးရှိ မိတ္ထီလာကန်ဘေးတွင် တည်ရှိသည်။ မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် မိတ္ထီလာခရိုင်နှင့် မိတ္ထီလာမြို့နယ်၏ ရုံးစိုက်ရာဖြစ်ပြီး ရန်ကုန်–မန္တလေး၊ ပုဂံ–တောင်ကြီးနှင့် မြင်းခြံဘက်သို့ ဆက်သွယ်သော လမ်းဆုံတစ်ခုဟု ဖော်ပြထားသည်။ လက်ရှိလမ်းကြောင်းနှင့် ခရီးသွားအခြေအနေများကို ဤလမ်းညွှန်အတွက် အတည်မပြုရသေးပါ။',
    'The same article reports local historical traditions about earlier town names and the lake, connecting them with King Anawrahta and King Alaung Sithu. These accounts are attributed to the article and have not been independently confirmed here.': 'ထိုဆောင်းပါးတွင် မြို့၏ ရှေးအမည်များနှင့် ကန်သမိုင်းဆိုင်ရာ ဒေသခံအစဉ်အလာများကို အနော်ရထာမင်းနှင့် အလောင်းစည်သူမင်းတို့နှင့် ဆက်စပ်ဖော်ပြထားသည်။ ဤအချက်များကို ဆောင်းပါးတွင် ဖော်ပြထားသည့်အဖြစ်သာ ရေးထားပြီး ဤနေရာတွင် သီးခြားအတည်မပြုရသေးပါ။',
    'Location & Reference Figures': 'တည်နေရာနှင့် ကိုးကားကိန်းဂဏန်းများ',
    'Coordinates and Population, with Dates': 'ရက်စွဲနှင့်အတူ တည်နေရာကိုဩဒိနိတ်နှင့် လူဦးရေ',
    'The article gives Meiktila’s approximate coordinates as 20.883° N, 95.883° E. The OpenStreetMap city-label reference used on this site is 20.8814° N, 95.8619° E. These are source-specific city references; neither is a surveyed boundary or an exact landmark entrance.': 'မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် မိတ္ထီလာ၏ ခန့်မှန်းကိုဩဒိနိတ်ကို 20.883° N, 95.883° E ဟု ဖော်ပြထားသည်။ ဤဆိုက်တွင် အသုံးပြုသည့် OpenStreetMap မြို့ညွှန်းကိုဩဒိနိတ်မှာ 20.8814° N, 95.8619° E ဖြစ်သည်။ ၎င်းတို့သည် ရင်းမြစ်တစ်ခုချင်းစီ၏ မြို့တည်နေရာညွှန်းများသာဖြစ်ပြီး မြို့နယ်နယ်နိမိတ်စစ်တမ်း သို့မဟုတ် အထင်ကရနေရာ၏ ဝင်ပေါက်အတိအကျ မဟုတ်ပါ။',
    'The article reports 25,891 residents and 3,730 households across 14 wards in 1963. This is a historical figure, not a current population estimate. Individual map pins on this site are shown only when a named map feature could be matched.': 'ဆောင်းပါးတွင် ၁၉၆၃ ခုနှစ်က ရပ်ကွက် ၁၄ ခုတွင် လူဦးရေ ၂၅,၈၉၁ ဦးနှင့် အိမ်ထောင်စု ၃,၇၃၀ ရှိကြောင်း ဖော်ပြထားသည်။ ၎င်းသည် အတိတ်ကာလကိန်းဂဏန်းဖြစ်ပြီး လက်ရှိလူဦးရေ ခန့်မှန်းချက်မဟုတ်ပါ။ ဤဆိုက်တွင် သီးခြားမြေပုံနေရာနှင့် ကိုက်ညီကြောင်း ရှာဖွေတွေ့ရှိသည့်အခါမှသာ အထင်ကရနေရာများ၏ pin များကို ပြထားသည်။',
    'Culture & Landmark Names': 'ယဉ်ကျေးမှုနှင့် အထင်ကရနေရာအမည်များ',
    'Places Listed in the Burmese Article': 'မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသော နေရာများ',
    'The article names pagodas including Nagayon (နဂါးရုံဘုရား), Antaku Lake Pagoda (အန္တကူရေလည်ဘုရား), Shwe Myin Tin (ရွှေမြင်တင်ဘုရား), Sikkhon Gyi (စည်းခုံကြီးဘုရား), Htee Thone Sein (ထီးသုံးဆင့်ဘုရား), and Phaung Taw Oo (ဖောင်တော်ဦးဘုရား).': 'ဆောင်းပါးတွင် နဂါးရုံဘုရား၊ အန္တကူရေလည်ဘုရား၊ ရွှေမြင်တင်ဘုရား၊ စည်းခုံကြီးဘုရား၊ ထီးသုံးဆင့်ဘုရားနှင့် ဖောင်တော်ဦးဘုရားတို့အပါအဝင် ဘုရားစေတီများကို ဖော်ပြထားသည်။',
    'It also mentions the Phaung Taw Oo festival and boat races. These names are reference leads only: photo matches, precise pins, current schedules, and visitor access have not all been independently confirmed.': 'ဖောင်တော်ဦးဘုရားပွဲနှင့် လှေပြိုင်ပွဲများကိုလည်း ဖော်ပြထားသည်။ ဤအမည်များသည် ကိုးကားရန်အချက်များသာဖြစ်ပြီး ဓာတ်ပုံနှင့် တစ်နေရာတည်းဖြစ်မှု၊ pin အတိအကျ၊ လက်ရှိအချိန်ဇယားနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'Source note:': 'ရင်းမြစ်မှတ်ချက်:',
    'These summaries are paraphrased from the': 'ဤအနှစ်ချုပ်များသည် အောက်ပါဆောင်းပါးကို ပြန်လည်ရေးသားထားခြင်းဖြစ်သည်။',
    'Burmese Wikipedia article: Meiktila': 'မြန်မာဝီကီပီးဒီးယား ဆောင်းပါး: မိတ္ထီလာမြို့',
    'Accessed December 3, 2026. Wikipedia is community-edited; historical accounts, old statistics, and current event details still need confirmation from reliable local or official sources.': '၂၀၂၆ ခုနှစ် ဒီဇင်ဘာ ၃ ရက်တွင် ကြည့်ရှုခဲ့သည်။ ဝီကီပီးဒီးယားကို လူထုက တည်းဖြတ်နိုင်သဖြင့် သမိုင်းမှတ်တမ်းများ၊ ကိန်းဂဏန်းဟောင်းများနှင့် လက်ရှိပွဲအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံ သို့မဟုတ် တရားဝင်ရင်းမြစ်များဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Meiktila, Myanmar': 'မိတ္ထီလာ၊ မြန်မာ',
    'City map reference: 20.8814° N, 95.8619° E': 'မြို့တည်နေရာမြေပုံညွှန်း: 20.8814° N, 95.8619° E',
    'Explore local photographs and map references for Meiktila, Mandalay Region, Myanmar.': 'မြန်မာနိုင်ငံ၊ မန္တလေးတိုင်း မိတ္ထီလာမြို့၏ ဒေသခံဓာတ်ပုံများနှင့် မြေပုံညွှန်းများကို လေ့လာပါ။',
    'Golden barge-shaped structure': 'ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံ',
    'Night-time lake scene': 'ကန်ဘေး ညအချိန်မြင်ကွင်း',
    'Night-time scene beside Meiktila Lake': 'မိတ္ထီလာကန်ဘေး ညအချိန်မြင်ကွင်း',
    'Map data & location references:': 'မြေပုံဒေတာနှင့် တည်နေရာရင်းမြစ်:',
    'OpenStreetMap contributors': 'OpenStreetMap ပံ့ပိုးသူများ',
    'The coordinates below identify the city label in OpenStreetMap, not a visitor office or a particular landmark.': 'အောက်ပါကိုဩဒိနိတ်သည် OpenStreetMap ပေါ်ရှိ မြို့ညွှန်းဖြစ်ပြီး ဧည့်သည်ရုံး သို့မဟုတ် အထင်ကရနေရာတစ်ခု၏ တည်နေရာမဟုတ်ပါ။',
    'City map reference': 'မြို့တည်နေရာမြေပုံညွှန်း',
    'No verified public number': 'အတည်ပြုထားသော အများပြည်သူသုံး ဖုန်းနံပါတ်မရှိပါ',
    'This demo stores messages only in this browser; it does not send them to an office. Local messages can be reviewed in the Admin Dashboard.': 'ဤစမ်းသပ်ဝဘ်ဆိုက်သည် စာများကို ဤ browser ထဲတွင်သာ သိမ်းဆည်းပြီး ရုံးသို့ မပို့ပါ။ သိမ်းထားသောစာများကို Admin Dashboard တွင် ကြည့်နိုင်သည်။',
    'Save a Local Message': 'စာတိုကို ဤစက်တွင် သိမ်းရန်',
    'Messages saved in this browser only; not sent to an office.': 'စာများကို ဤ browser ထဲတွင်သာ သိမ်းထားပြီး ရုံးသို့ မပို့ပါ။',
    'Start with places selected from the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုမှ ရွေးချယ်ထားသော နေရာများကို စတင်လေ့လာပါ။',
    'Meiktila’s named lake and the causeway area shown in the local photo collection.': 'ဒေသခံဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသော မိတ္ထီလာကန်နှင့် တံတားလမ်းဧရိယာ။',
    'Meiktila Lake is mapped as a named water feature in OpenStreetMap. The exact visitor entrance and causeway pin have not been independently confirmed, so use the map search and verify locally before travelling.': 'OpenStreetMap တွင် မိတ္ထီလာကန်ကို အမည်ပါရေကန်အဖြစ် ဖော်ပြထားသည်။ ဧည့်သည်ဝင်ပေါက်နှင့် တံတားလမ်း pin အတိအကျကို သီးခြားအတည်မပြုရသေးသဖြင့် မြေပုံရှာဖွေပြီး ခရီးမသွားမီ ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'A golden barge-shaped structure shown in the supplied Meiktila photo collection.': 'ပေးထားသော မိတ္ထီလာဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသော ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံ။',
    'A pagoda identified as Shwe Myin Tin in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေမြင်တင်ဟု ဖော်ပြထားသော ဘုရား။',
    'A pagoda identified as Nagarayon in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် နဂါးရုံဟု ဖော်ပြထားသော ဘုရား။',
    'A temple identified as Shwe Su Pan Dhamma Thukha in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေစုပန် ဓမ္မသုခဟု ဖော်ပြထားသော ဘုရား။',
    'A night-time lake scene from the supplied photo collection; event details are unconfirmed.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုမှ ကန်ဘေးညမြင်ကွင်းဖြစ်ပြီး ပွဲအချက်အလက်ကို အတည်မပြုရသေးပါ။',
    'Meiktila Bus Terminal': 'မိတ္ထီလာ ကားဂိတ်',
    'OpenStreetMap lists a bus terminal on NH12. Confirm current routes and schedules locally.': 'OpenStreetMap တွင် NH12 လမ်းရှိ ကားဂိတ်ကို ဖော်ပြထားသည်။ လက်ရှိခရီးစဉ်နှင့် အချိန်ဇယားကို ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'NH12, Kyi Taw Kone Quarter, Meiktila': 'NH12 လမ်း၊ ကျီတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာ',
    'Listed as a hotel in OpenStreetMap. Confirm that it is open and verify services before booking.': 'OpenStreetMap တွင် ဟိုတယ်အဖြစ် ဖော်ပြထားသည်။ ကြိုတင်မှာယူခြင်းမပြုမီ လက်ရှိဖွင့်လှစ်မှုနှင့် ဝန်ဆောင်မှုများကို အတည်ပြုပါ။',
    'NH26, Pauk Chaung Quarter, Meiktila': 'NH26 လမ်း၊ ပေါက်ချောင်းရပ်ကွက်၊ မိတ္ထီလာ',
    'Search this name in Google Maps': 'ဤအမည်ကို Google Maps တွင် ရှာရန်',
    'Search Google Maps': 'Google Maps တွင် ရှာရန်',
    'Location source: OpenStreetMap': 'တည်နေရာရင်းမြစ်: OpenStreetMap',
    'Exact location not independently confirmed.': 'တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'Coordinate source URL': 'ကိုဩဒိနိတ်ရင်းမြစ် URL',
    'Leave both coordinates blank if the exact pin is unknown. If you enter coordinates, add the map source URL.': 'pin အတိအကျမသိပါက ကိုဩဒိနိတ်နှစ်ခုစလုံးကို ဗလာထားပါ။ ကိုဩဒိနိတ်ဖြည့်ပါက မြေပုံရင်းမြစ် URL ကို ထည့်ပါ။',
    'Enter both coordinates, or leave both blank until the location is verified.': 'တည်နေရာအတည်ပြုမရသေးပါက ကိုဩဒိနိတ်နှစ်ခုစလုံးကို ဗလာထားပါ၊ သို့မဟုတ် နှစ်ခုစလုံးကို ဖြည့်ပါ။',
    'Add a source URL for the coordinates, or leave both coordinates blank.': 'ကိုဩဒိနိတ်ရင်းမြစ် URL ကို ထည့်ပါ၊ သို့မဟုတ် ကိုဩဒိနိတ်နှစ်ခုစလုံးကို ဗလာထားပါ။',
    'Explore pagodas, lakeside places, heritage sites, and more around Meiktila.': 'မိတ္ထီလာမြို့ရှိ ဘုရားများ၊ ကန်ဘေးနေရာများ၊ သမိုင်းဝင်နေရာများနှင့် အခြားလည်ပတ်စရာများကို ကြည့်ရှုပါ။',
    'Historic lake and a main recreation landmark in Meiktila.': 'မြို့၏ အဓိက အထင်ကရ အပန်းဖြေနေရာဖြစ်သော သမိုင်းဝင်ကန်ကြီး။',
    'Meiktila Lake is a historic lake said to have existed before King Anawrahta’s reign, and it is a principal landmark and recreation area in the city.': 'အနော်ရထာမင်းလက်ထက် မတိုင်မီကတည်းက တည်ရှိခဲ့သော သမိုင်းဝင်ကန်ကြီးဖြစ်ပြီး မြို့၏ အဓိက အထင်ကရ အပန်းဖြေနေရာဖြစ်သည်။',
    'Historic pagoda on Meiktila Lake with an annual Tawthalin festival and boat races.': 'မိတ္ထီလာကန်အတွင်းရှိ သမိုင်းဝင်ဘုရားဖြစ်ပြီး နှစ်စဉ် တော်သလင်းလတွင် လှေပြိုင်ပွဲနှင့် ဘုရားပွဲ ကျင်းပသည်။',
    'A historic pagoda located within Meiktila Lake. A traditional boat race and pagoda festival are held annually in Tawthalin.': 'မိတ္ထီလာကန်အတွင်း တည်ရှိသော သမိုင်းဝင်စေတီတော်ဖြစ်ပြီး နှစ်စဉ် တော်သလင်းလတွင် ရိုးရာလောင်းလှေပြိုင်ပွဲနှင့် ဘုရားပွဲတော် စည်ကားစွာ ကျင်းပလေ့ရှိသည်။',
    'A revered historic pagoda and ornament of Meiktila.': 'မိတ္ထီလာမြို့၏ ကျက်သရေဆောင် ရှေးဟောင်းစေတီတော်တစ်ဆူ။',
    'Shwe Myin Tin is a revered historic pagoda and one of the ornaments of Meiktila.': 'မိတ္ထီလာမြို့၏ ကျက်သရေဆောင် ရှေးဟောင်းသမိုင်းဝင် တန်ခိုးကြီးစေတီတော်တစ်ဆူ ဖြစ်သည်။',
    'Historic pagoda with an old World War II tank in its grounds.': 'ဘုရားဝင်းအတွင်း ဒုတိယကမ္ဘာစစ်လက်ကျန် တင့်ကားဟောင်းရှိသော သမိုင်းဝင်ဘုရား။',
    'Nagarayon is a historic pagoda, and an old World War II tank can also be viewed within the temple grounds.': 'ရှေးဟောင်းသမိုင်းဝင် ဘုရားတစ်ဆူဖြစ်ပြီး ဘုရားဝင်းအတွင်း၌ ဒုတိယကမ္ဘာစစ်လက်ကျန် တင့်ကားဟောင်းကိုပါ လေ့လာကြည့်ရှုနိုင်သည်။',
    'A prominent pagoda in Meiktila, regularly visited by pilgrims.': 'မြို့တွင်းရှိ ထင်ရှားသော စေတီတော်တစ်ဆူဖြစ်ပြီး ဘုရားဖူးများ အစဉ်အမြဲ လာရောက်ဖူးမြော်ကြသည်။',
    'Dhamma Thukha Shwezigon is a prominent pagoda in town that pilgrims regularly visit and pay homage to.': 'မြို့တွင်းရှိ ထင်ရှားသော စေတီတော်တစ်ဆူဖြစ်ပြီး ဘုရားဖူးများ အစဉ်အမြဲ လာရောက်ဖူးမြော်ကြသည်။',
    'A notable landmark at a town-centre intersection.': 'မြို့လယ်လမ်းဆုံရှိ အထင်ကရအမှတ်အသားတစ်ခု။',
    'Meiktila Clock Tower is one of the town centre’s landmarks and is located at a town intersection.': 'မိတ္ထီလာမြို့လယ်၏ အထင်ကရ အမှတ်အသားတစ်ခုဖြစ်ပြီး မြို့တွင်းလမ်းဆုံတွင် တည်ရှိသည်။',
    'A peaceful pagoda on an island in Meiktila Lake.': 'မိတ္ထီလာကန် ရေလယ်ကျွန်းပေါ်ရှိ အေးချမ်းသောဘုရား။',
    'Antaku Yay Lal Pagoda stands on an island in Meiktila Lake, offering a quiet atmosphere and beautiful views across the water.': 'မိတ္ထီလာကန် ရေလယ်ကျွန်းပေါ်တွင် တည်ရှိသောကြောင့် အေးချမ်းတိတ်ဆိတ်ပြီး ကန်ရေပြင်ရှုခင်းကို လှပစွာ မြင်တွေ့နိုင်သည်။',
    'Historic brick monastery with surviving traditional architecture.': 'ရှေးဟောင်းဗိသုကာလက်ရာများ ကျန်ရှိနေသည့် သမိုင်းဝင်အုတ်ကျောင်း။',
    'Mondaing Brick Monastery is a historic monastery in Mondaing Village, with ancient brick architecture still remaining.': 'ရှေးဟောင်းဗိသုကာလက်ရာများ ကျန်ရှိနေသေးသည့် သမိုင်းဝင် အုတ်ကျောင်းတော်ကြီး ဖြစ်သည်။',
    'A historic pagoda associated with the Meiktila region.': 'မိတ္ထီလာဒေသနှင့် သမိုင်းကြောင်းဆက်နွယ်သော ရှေးဟောင်းဘုရား။',
    'Shwe Saw Lu is an ancient pagoda with historical connections to the Meiktila region.': 'မိတ္ထီလာဒေသရှိ သမိုင်းကြောင်းဆက်နွယ်မှုရှိသော ရှေးဟောင်းဘုရားတစ်ဆူ ဖြစ်သည်။',
    'A park suited to evening walks with family and friends.': 'မိသားစုနှင့် လူငယ်များ ညနေပိုင်း အပန်းဖြေလမ်းလျှောက်ရန် သင့်တော်သော ပန်းခြံ။',
    'General Aung San Park is a suitable place for families and young people to relax and take an evening walk.': 'မိသားစုနှင့် လူငယ်များ ညနေပိုင်း အပန်းဖြေလမ်းလျှောက်ရန် သင့်တော်သော ပန်းခြံဖြစ်သည်။',
    'Causeway bridge separating Meiktila Lake’s north and south basins.': 'မိတ္ထီလာကန်၏ တောင်ကန်နှင့် မြောက်ကန်ကို ပိုင်းခြားထားသော တံတားလမ်းမကြီး။',
    'Meiktila Lake Causeway Bridge is a road bridge separating the south and north parts of the lake, and it is a scenic place to watch the sunset.': 'တောင်ကန်နှင့် မြောက်ကန်ကို ပိုင်းခြားထားသော တံတားလမ်းမကြီးဖြစ်ပြီး နေဝင်ချိန်ရှုခင်း ကြည့်ရှုရန် အကောင်းဆုံးနေရာဖြစ်သည်။',
    'A dam where visitors can enjoy nature and water scenery.': 'သဘာဝရှုခင်းနှင့် ရေပြင်အလှကို ခံစားရင်း အပန်းဖြေနိုင်သော ဆည်။',
    'Mondaing Dam is a place to relax while enjoying the natural surroundings and the beauty of the water.': 'သဘာဝရှုခင်းများနှင့် ရေပြင်အလှကို ခံစားရင်း အပန်းဖြေနိုင်သော ဆည်တစ်ခု ဖြစ်သည်။',
    'The principal arts and science university in Meiktila District.': 'မိတ္ထီလာခရိုင်အတွင်းရှိ အဓိက ဝိဇ္ဇာ/သိပ္ပံ တက္ကသိုလ်ကြီး။',
    'Meiktila University is the main arts and science university in Meiktila District.': 'မိတ္ထီလာခရိုင်အတွင်းရှိ အဓိက ဝိဇ္ဇာ/သိပ္ပံ တက္ကသိုလ်ကြီး ဖြစ်သည်။',
    'One of Myanmar’s three well-known universities of economics.': 'မြန်မာနိုင်ငံ၏ ထင်ရှားသော စီးပွားရေးတက္ကသိုလ်ကြီး ၃ ခုအနက် တစ်ခု။',
    'Meiktila University of Economics is one of the three well-known economics universities in Myanmar.': 'မြန်မာနိုင်ငံ၏ ထင်ရှားသော စီးပွားရေးတက္ကသိုလ်ကြီး ၃ ခုအနက် တစ်ခုအပါအဝင် ဖြစ်သည်။',
    'Myanmar’s only aerospace university and a point of pride for Meiktila.': 'မြန်မာနိုင်ငံ၏ တစ်ခုတည်းသော လေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ်ဖြစ်ပြီး မိတ္ထီလာမြို့၏ ဂုဏ်ယူဖွယ်ရာနေရာ။',
    'Myanmar Aerospace Engineering University is the country’s only aerospace university and a source of pride for Meiktila.': 'မြန်မာနိုင်ငံ၏ တစ်ခုတည်းသော လေကြောင်းနှင့် အာကာသပညာ တက္ကသိုလ်ကြီးဖြစ်ပြီး မိတ္ထီလာမြို့၏ ဂုဏ်ယူဖွယ်ရာ နေရာတစ်ခုဖြစ်သည်။',
    'Located by Meiktila Lake, this restaurant offers a garden-style setting for dining with lake views.': 'မိတ္ထီလာကန်ဘေးတွင် တည်ရှိပြီး ကန်ရေပြင်ရှုခင်း (Lake View) နှင့်အတူ ဥယျာဉ်ပုံစံ အပြင်အဆင်ဖြင့် အပန်းဖြေစားသောက်နိုင်သော ဆိုင်ဖြစ်သည်။',
    'A popular place to relax and dine with family or friends while enjoying the lake view and sunset.': 'ကန်ဘေးရှုခင်းနှင့် နေဝင်ချိန်အလှကို ခံစားရင်း မိသားစု၊ သူငယ်ချင်းများနှင့် အနားယူစားသောက်ရန် လူကြိုက်များသော ဆိုင်ဖြစ်သည်။',
    'Offers Chinese food and a variety of dishes in a spacious, clean interior.': 'တရုတ်အစားအစာနှင့် ဟင်းလျာမျိုးစုံ ရရှိနိုင်ပြီး ဆိုင်အတွင်းပိုင်း ကျယ်ဝန်းသန့်ရှင်းသဖြင့် လူသိများသည်။',
    'A popular stop for Shan breakfast and other foods among travelers and local residents.': 'မနက်စာ ရှမ်းအစားအစာနှင့် အခြားစားဖွယ်ရာများအတွက် ခရီးသွားများနှင့် ဒေသခံများ အလာများသော ဆိုင်ဖြစ်သည်။',
    'Popular for Myanmar rice meals and fried chicken.': 'မြန်မာထမင်းဟင်းနှင့် ကြက်ကြော်များ လူကြိုက်များသော စားသောက်ဆိုင် ဖြစ်သည်။',
    'A local favorite for Myanmar food and a variety of fried snacks.': 'မြန်မာအစားအစာနှင့် အကြော်အလှော်မျိုးစုံ ရရှိနိုင်သော ဒေသခံများ အကြိုက်တွေ့သည့် ဆိုင်ဖြစ်သည်။',
    'A restaurant with good-tasting food that is convenient for family dining.': 'အစားအသောက် အရသာကောင်းမွန်ပြီး မိသားစုလိုက် စားသောက်ရန် အဆင်ပြေသော ဆိုင်တစ်ဆိုင် ဖြစ်သည်။',
    'Located near Meiktila Lake, this hotel is popular with travelers for its neat, attractive decor.': 'မိတ္ထီလာကန်အနီးတွင် တည်ရှိပြီး သပ်ရပ်လှပသော အပြင်အဆင်များဖြင့် ခရီးသွားများ တည်းခိုရန် လူကြိုက်များသော ဟိုတယ်ဖြစ်သည်။',
    'A long-established hotel in Meiktila where many travelers stay.': 'မိတ္ထီလာမြို့ရှိ သက်တမ်းရင့် ဟိုတယ်ကြီးတစ်ခုဖြစ်ပြီး ခရီးသွားဧည့်သည်များ အများဆုံးတည်းခိုလေ့ရှိသည်။',
    'Travel by': 'သွားလာမည့်ယာဉ်',
    'Car': 'ကား / ဆိုင်ကယ်',
    'Bicycle': 'စက်ဘီး',
    'On foot': 'လမ်းလျှောက်',
    'Show route': 'လမ်းကြောင်းပြရန်',
    'Finding your location…': 'သင့်တည်နေရာကို ရှာဖွေနေသည်…',
    'Start': 'စတင်ရန်',
    'Arrive at destination': 'သတ်မှတ်နေရာသို့ ရောက်ရှိပါပြီ',
    'Could not load the route. Check your connection or use Google Maps.': 'လမ်းကြောင်းကို ဖွင့်မရပါ။ အင်တာနက်စစ်ဆေးပါ သို့မဟုတ် Google Maps ကို အသုံးပြုပါ။',
    'from your location': 'သင့်တည်နေရာမှ',
    'from Meiktila town centre': 'မိတ္ထီလာမြို့လယ်မှ',
    'location blocked, starting from Meiktila town centre': 'တည်နေရာခွင့်ပြုချက်မရသဖြင့် မိတ္ထီလာမြို့လယ်မှ စတင်မည်',
    ' on ': ' လမ်းပေါ်တွင် '
  };
  
  // ---- Added translations (audit of EN/MY modes) ----
  const EXTRA_EN = {
 "ပန်းနုရောင် စားသောက်ဆိုင် (Pan Nu Yaung Restaurant)": "Pan Nu Yaung Restaurant",
 "မစ္စတာလင်း ကဖေး (Mr. Lin Cafe)": "Mr. Lin Cafe",
 "VVC9+R7F၊ မိတ္ထီလာကန်အရှေ့ဘက် မင်းဝံတောင်ကုန်းပေါ်": "VVC9+R7F, on Min Wun Hill east of Meiktila Lake",
 "VVH2+7W8၊ နန်းတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာမြို့": "VVH2+7W8, Nandawgon Quarter, Meiktila",
 "VVH2+7W8၊ နန်းတော်ကုန်းရပ်ကွက်၊ ကန်ပတ်လမ်းအနီး": "VVH2+7W8, Nandawgon Quarter, near the lake road",
 "20.962907, 95.9601143၊ မိတ္ထီလာမြို့ (Google Maps listing)": "20.962907, 95.9601143, Meiktila (Google Maps listing)",
 "လင်းဇင်းရပ်ကွက်၊ မိတ္ထီလာမြို့": "Linzin Quarter, Meiktila",
 "VRHV+2R7၊ မိတ္ထီလာမြို့": "VRHV+2R7, Meiktila",
 "VRHV+2R7, မိတ္ထီလာမြို့": "VRHV+2R7, Meiktila",
 "Bubble Tea၊ Milk Tea နှင့် စားသောက်ဖွယ်ရာမျိုးစုံ ရရှိနိုင်ပါသည်။ ဖုန်း 09978286969။": "Bubble tea, milk tea, and a variety of food are available. Call 09978286969.",
 "MAEU ကျောင်းဝင်းအတွင်းရှိ canteen ဖြစ်ပါသည်။": "A canteen inside the MAEU campus.",
 "မြန်မာနိုင်ငံလေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ် ကျောင်းဝင်းအတွင်းရှိ စားသောက်ဆိုင်ဖြစ်ပါသည်။": "A canteen inside the Myanmar Aerospace Engineering University campus.",
 "Bubble Tea၊ Milk Tea နှင့် အအေးမျိုးစုံ၊ ကြက်စပ်ထမင်း (၆,၅၀၀ ကျပ်ဝန်းကျင်)၊ ကျောက်အိုးပူထမင်းကြော် (၁၁,၀၀၀ ကျပ်ဝန်းကျင်)၊ ခေါက်ဆွဲ၊ ကိုရီးယားထမင်းသုပ်၊ Takoyaki mixed set (၃၀,၀၀၀ ကျပ်ဝန်းကျင်)၊ Egg roll mixed set၊ Sweet Tteok၊ မာလာကင်းသုပ်၊ အပ်မှိုထောင်းနှင့် ဂုတ်သားကင်တို့ ရရှိနိုင်ပါသည်။ ဖုန်း 09978286969၊ Viber 09799100755။ Facebook: https://www.facebook.com/teaforyoumeiktila/၊ TikTok: https://www.tiktok.com/@teaforyou.meiktila": "Bubble tea, milk tea, cold drinks, Korean meals, noodles, and popular snacks are available. Call 09978286969 or Viber 09799100755.",
 "ဟင်းပွဲမျိုးစုံ၊ ကော်ဖီ၊ ရေခဲမုန့်နှင့် အအေးမျိုးစုံ ရရှိနိုင်ပြီး မွေးနေ့ကိတ်များလည်း မှာယူနိုင်ပါသည်။ Delivery ဝန်ဆောင်မှုရှိပါသည်။ ဖုန်း 09-880 2000 81။": "A restaurant serving a variety of dishes, coffee, ice cream, cold drinks, and made-to-order birthday cakes. Delivery is available. Call 09-880 2000 81.",
 "နေ့စဉ် မနက် ၆:၀၀ မှ ည ၁၁:၀၀ အထိ ဖွင့်သည်။ ကော်ဖီ၊ လက်ဖက်ရည်၊ သစ်သီးဖျော်ရည်၊ ရှမ်းခေါက်ဆွဲ၊ ငါးပိထမင်းကြော်၊ ဘာဂါ၊ အဆာပြေနှင့် အချိုပွဲများ ရရှိနိုင်ပါသည်။ အတွင်းနှင့် အပြင်ထိုင်ခုံ၊ ဆိုင်ထိုင်စား၊ ပါဆယ်၊ Drive-through နှင့် Delivery ဝန်ဆောင်မှုရှိသည်။ ငွေသားဖြင့်သာ ပေးချေနိုင်ပြီး လမ်းဘေးတွင် အခမဲ့ကားရပ်နားနိုင်ပါသည်။ အဆင့်သတ်မှတ်ချက် 3.7/5 (သုံးသပ်ချက် ၁၈၄ ခု)။ ဖုန်း 09 42586 4442။": "Open daily from 6:00 AM to 11:00 PM, serving coffee, tea, juice, meals, burgers, snacks, and desserts. Dine-in, takeout, drive-through, and delivery are available. Call 09 42586 4442.",
 "3.8 / 5 (သုံးသပ်ချက် ၂၃ ခု)": "3.8 / 5 (23 reviews)",
 "4.2 / 5 (သုံးသပ်ချက် ၄၈ ခု)": "4.2 / 5 (48 reviews)",
 "ကန်ဘေးရှုခင်း": "Lakeside view",
 "ကန်ရေပြင်ရှုခင်း": "Lake water view",
 "ကလေးများအတွက် သင့်တော်သောနေရာ": "Suitable for children",
 "ကျယ်ဝန်းစိမ်းလန်းပြီး ဝိဇ္ဇာနှင့် သိပ္ပံဘွဲ့ (B": "Spacious and green; offers Arts and Science degrees (B",
 "တရုတ်အစားအစာ၊ မြန်မာထမင်းဟင်းနှင့် စားဖွယ်စုံ ရရှိနိုင်ပါသည်": "Chinese dishes, Myanmar rice meals, and a wide variety of food are available",
 "တရုတ်အစားအစာ၊ မြန်မာထမင်းဟင်းနှင့် စားဖွယ်စုံ ရရှိနိုင်ပါသည်။": "Chinese dishes, Myanmar rice meals, and a wide variety of food are available.",
 "ထီလာပုဂံ ရှေးဟောင်းစေတီများ": "Htila Bagan Ancient Pagodas",
 "ဓမ္မသုခ ရွှေစည်းခုံစေတီတော်": "Dhamma Thukha Shwezigon Pagoda",
 "နဂါးရုံ မဟာဗောဓိစေတီတော် (နဂါးရုံဘုရား)": "Nagayon Mahabodhi Pagoda (Nagayon Pagoda)",
 "နန်းတော်ကုန်းရပ်ကွက်၊ ကန်တော်အနီး": "Nandawgon Quarter, near the lake",
 "နန်းတော်ကုန်းရပ်ကွက်၊ ကန်ဘေး": "Nandawgon Quarter, beside the lake",
 "ဗိုလ်ချုပ်ပန်းခြံ (ဗိုလ်ချုပ်အောင်ဆန်းပန်းခြံ)": "Bogyoke Park (Bogyoke Aung San Park)",
 "ဘီးတပ်ကုလားထိုင် ဝင်ရောက်နိုင်သော ဝင်ပေါက်": "Wheelchair-accessible entrance",
 "မိတ္ထီလာ ကန်တံတား (ကန်ကူးတံတားလမ်း)": "Meiktila Lake Bridge (Lake Crossing Bridge Road)",
 "မိတ္ထီလာ-တောင်ကြီးလမ်းအနီး (ဧရိယာ ၁၁၅.၈၄ ဧက)": "Near the Meiktila–Taunggyi road (area 115.84 acres)",
 "မိတ္ထီလာ-မန္တလေးလမ်းအနီး": "Near the Meiktila–Mandalay road",
 "မိတ္ထီလာကန် (တောင်ကန်နှင့် မြောက်ကန်)": "Meiktila Lake (South Lake and North Lake)",
 "မိတ္ထီလာကန် ကန်ဦးထိပ်ဘက် (မိတ္ထီလာကန်ဘောင်အနီး)": "Head of Meiktila Lake (near the lake embankment)",
 "မိတ္ထီလာကန် ရေပြင်အတွင်း (နန်းတော်ကုန်းရပ်ကွက်အနီး)": "In the middle of Meiktila Lake (near Nandawgon Quarter)",
 "မိတ္ထီလာကန်စပ်အနီး": "Near the Meiktila lakeshore",
 "မိတ္ထီလာကန်ဘေး": "Beside Meiktila Lake",
 "မိတ္ထီလာကန်အနီး": "Near Meiktila Lake",
 "မိတ္ထီလာမြို့ တောင်ဘက်ပိုင်း": "Southern part of Meiktila",
 "မိတ္ထီလာမြို့ အနောက်ဘက်ခြမ်း": "Western part of Meiktila",
 "မိတ္ထီလာမြို့ အရှေ့ဘက်ပိုင်း": "Eastern part of Meiktila",
 "မိတ္ထီလာမြို့လယ်၊ ဈေးအနောက်ဘက်လမ်းပိုင်းအနီး": "Central Meiktila, near the western market road",
 "မိတ္ထီလာမြို့အနီး ကျေးလက်ဒေသ": "Rural area near Meiktila",
 "မိုးကောင်းအန္တကူ ရေလယ်စေတီတော်": "Moe Kaung Antaku Lake Pagoda",
 "မြို့တွင်းပိုင်း": "Inside the town",
 "မြို့လယ်ပိုင်း": "Town centre",
 "ယာဉ်ရပ်နားရန်နေရာ": "Parking area",
 "ရန်ကုန်-မန္တလေး လမ်းမကြီးဘေး": "Beside the Yangon–Mandalay highway",
 "ရန်ကုန်-မန္တလေး အမြန်လမ်း မိုင်တိုင် ၂၈၅": "Yangon–Mandalay Expressway, milepost 285",
 "ရေကူးကန်": "Swimming pool",
 "ရွှေစောလူးစေတီတော်": "Shwe Saw Lu Pagoda",
 "သန့်စင်ခန်းများ": "Restrooms",
 "သန့်ရှင်းသပ်ရပ်ပြီး မြို့တွင်းသွားလာရန် အဆင်ပြေပါသည်": "Clean and tidy, convenient for getting around town",
 "သန့်ရှင်းသပ်ရပ်ပြီး မြို့တွင်းသွားလာရန် အဆင်ပြေပါသည်။": "Clean and tidy, convenient for getting around town.",
 "သပြေဝအနီး (မိတ္ထီလာ-မန္တလေး လမ်းမကြီးဘေး)": "Near Thabyewa (beside the Meiktila–Mandalay highway)",
 "သမိုင်းဝင် ဖောင်တော်ဦးစေတီတော် (ကရဝိက်ဖောင်တော်)": "Historic Phaung Daw Oo Pagoda (Karaweik Royal Barge)",
 "သွားလာရေး လွယ်ကူအဆင်ပြေပါသည်": "Easy and convenient to reach",
 "သွားလာရေး လွယ်ကူအဆင်ပြေပါသည်။": "Easy and convenient to reach.",
 "ဥယျာဉ်ဝင်း": "Garden grounds",
 "၂၄ နာရီ ဖွင့်လှစ်": "Open 24 hours",
 "ကန်ကူးကွန်ကရစ်တံတားမှ ဖြတ်သန်းသွားရောက် ဖူးမြော်နိုင်ပြီး မီးကြာလွှတ်မျှောပူဇော်ပွဲကဲ့သို့ ပွဲတော်များ ကျင်းပလေ့ရှိပါသည်": "It can be visited by crossing the concrete lake bridge, and festivals such as the lotus-lamp floating offering are held there",
 "ကန်ကူးကွန်ကရစ်တံတားမှ ဖြတ်သန်းသွားရောက် ဖူးမြော်နိုင်ပြီး မီးကြာလွှတ်မျှောပူဇော်ပွဲကဲ့သို့ ပွဲတော်များ ကျင်းပလေ့ရှိပါသည်။ (ကန်ရေလျှံချိန်တွင် တံတားပေါ် ရေကျော်တတ်သဖြင့် ယာယီပိတ်ထားတတ်ပါသည်။)": "It can be visited by crossing the concrete lake bridge, and festivals such as the lotus-lamp floating offering are held there. (When the lake overflows, water can cover the bridge, so it is sometimes closed temporarily.)",
 "ကန်ရေပြင်ရှုခင်းနှင့်အတူ ညစာနှင့် အအေးမျိုးစုံ သုံးဆောင်နိုင်ပါသည်": "Dinner and a variety of cold drinks can be enjoyed with a view of the lake",
 "ကန်ရေပြင်ရှုခင်းနှင့်အတူ ညစာနှင့် အအေးမျိုးစုံ သုံးဆောင်နိုင်ပါသည်။": "Dinner and a variety of cold drinks can be enjoyed with a view of the lake.",
 "ခရီးသွားများနှင့် ဒေသခံများအတွက် လမ်းညွှန်အမှတ်အသားတစ်ခုအဖြစ် ထင်ရှားပါသည်": "A prominent landmark for travelers and locals",
 "ခရီးသွားများနှင့် ဒေသခံများအတွက် လမ်းညွှန်အမှတ်အသားတစ်ခုအဖြစ် ထင်ရှားပါသည်။": "A prominent landmark for travelers and locals.",
 "စိမ်းလန်းကျယ်ဝန်းသည့် ဥယျာဉ်ဝင်း၊ ရေကူးကန်နှင့် ကန်ဘေးရှုခင်းတို့ကြောင့် ထင်ရှားပါသည်": "Known for its spacious green gardens, swimming pool, and lakeside views",
 "စိမ်းလန်းကျယ်ဝန်းသည့် ဥယျာဉ်ဝင်း၊ ရေကူးကန်နှင့် ကန်ဘေးရှုခင်းတို့ကြောင့် ထင်ရှားပါသည်။": "Known for its spacious green gardens, swimming pool, and lakeside views.",
 "စေတီတော်ရင်ပြင် ကရဝိက်တန်ဆောင်း မှန်ကျောင်းအတွင်း စကြာမုနိကြေးသွန်းရုပ်ပွားတော်မြတ်အပါအဝင် ဗုဒ္ဓဆင်းတုတော်များကို ကိုးကွယ်ထားပြီး နှစ်စဉ် တော်သလင်းလတွင် ဗုဒ္ဓပူဇနိယပွဲတော်နှင့် မြန်မာ့ရိုးရာ လောင်းလှေပြိုင်ပွဲ (ကရဝိက်ဖောင်တော်ပွဲ) ကျင်းပပါသည်။": "Buddha images, including the bronze Sakyamuni image in the glass hall of the Karaweik pavilion on the pagoda terrace, are enshrined here. Each year in the month of Tawthalin, a Buddha worship festival and the traditional Myanmar boat race (Karaweik royal barge festival) are held.",
 "စေတီတော်ရင်ပြင် ကရဝိက်တန်ဆောင်း မှန်ကျောင်းအတွင်း စကြာမုနိကြေးသွန်းရုပ်ပွားတော်မြတ်အပါအဝင် ဗုဒ္ဓဆင်းတုတော်များကို ကိုးကွယ်ထားပြီး နှစ်စဉ် တော်သလင်းလတွင် ဗုဒ္ဓပူဇနိယပွဲတော်နှင့် မြန်မာ့ရိုးရာ…": "Buddha images, including the bronze Sakyamuni image in the glass hall of the Karaweik pavilion on the pagoda terrace, are enshrined here. Each year…",
 "စေတီပရဝုဏ်မှနေ၍ မိတ္ထီလာကန်တော်ကြီး၏ ရေပြင်ရှုခင်းကျယ်ကို ကြည့်ရှုနိုင်ပြီး နှစ်စဉ် သီတင်းကျွတ်လတွင် ဆီမီးတစ်ထောင် ထွန်းညှိပူဇော်ပွဲ ကျင်းပပါသည်": "From the pagoda precinct you can take in wide views of the great Meiktila Lake, and each year in Thadingyut a festival of a thousand oil lamps is held",
 "စေတီပရဝုဏ်မှနေ၍ မိတ္ထီလာကန်တော်ကြီး၏ ရေပြင်ရှုခင်းကျယ်ကို ကြည့်ရှုနိုင်ပြီး နှစ်စဉ် သီတင်းကျွတ်လတွင် ဆီမီးတစ်ထောင် ထွန်းညှိပူဇော်ပွဲ ကျင်းပပါသည်။": "From the pagoda precinct you can take in wide views of the great Meiktila Lake, and each year in Thadingyut a festival of a thousand oil lamps is held.",
 "ညနေနေဝင်ချိန် ကန်ရေပြင်ရှုခင်းကို အခန်းမှ ကြည့်ရှုခံစားနိုင်ပါသည်": "You can enjoy the view of the lake at sunset from your room",
 "ညနေနေဝင်ချိန် ကန်ရေပြင်ရှုခင်းကို အခန်းမှ ကြည့်ရှုခံစားနိုင်ပါသည်။": "You can enjoy the view of the lake at sunset from your room.",
 "တံတားပေါ်မှ ဖြတ်သန်းစဉ် ဘေးနှစ်ဖက်စလုံးရှိ ရေပြင်ရှုခင်းကျယ်၊ ညနေဆည်းဆာနှင့် ညပိုင်းမီးရောင်အလှများကို ကြည့်ရှုခံစားနိုင်ပါသည်": "Crossing the bridge, you can enjoy wide water views on both sides, the evening twilight, and the night-time lights",
 "တံတားပေါ်မှ ဖြတ်သန်းစဉ် ဘေးနှစ်ဖက်စလုံးရှိ ရေပြင်ရှုခင်းကျယ်၊ ညနေဆည်းဆာနှင့် ညပိုင်းမီးရောင်အလှများကို ကြည့်ရှုခံစားနိုင်ပါသည်။": "Crossing the bridge, you can enjoy wide water views on both sides, the evening twilight, and the night-time lights.",
 "ပုဂံခေတ် နရပတိစည်သူမင်းကြီး တည်ထားကိုးကွယ်ခဲ့သည့် ရှေးဟောင်းသမိုင်းဝင် စေတီတော်ဖြစ်ပြီး မိတ္ထီလာကန်နှင့် သမိုင်းဆက်နွှယ်မှုရှိပါသည်။ နှစ်စဉ် တန်ဆောင်မုန်းလတွင် မသိုးသင်္ကန်း ရက်လုပ်ပူဇော်ပွဲ ကျင်းပလေ့ရှိပါသည်။": "An ancient historic pagoda founded by King Narapatisithu of the Bagan era, with historical ties to Meiktila Lake. Each year in Tazaungmon, a robe-weaving and offering ceremony is customarily held.",
 "ပုဂံခေတ် အနော်ရထာမင်းနှင့် သားတော် စောလူးမင်းတို့ လက်ထက်သမိုင်းကြောင်းနှင့် ဆက်နွှယ်တည်ထားခဲ့သည့် စေတီတော် ဖြစ်ပါသည်။": "A pagoda built in connection with the history of the Bagan-era King Anawrahta and his son King Saw Lu.",
 "ပုဂံဒေသကဲ့သို့ ရှေးဟောင်းအုတ်စေတီငယ်များ စုဝေးနေသဖြင့် 'ထီလာပုဂံ' ဟု ထင်ရှားပြီး ဓာတ်ပုံရိုက်ကူးရန် အထူးကောင်းမွန်ပါသည်": "Known as 'Htila Bagan' because many small ancient brick pagodas are clustered together as in the Bagan area, and especially good for photography",
 "ပုဂံဒေသကဲ့သို့ ရှေးဟောင်းအုတ်စေတီငယ်များ စုဝေးနေသဖြင့် 'ထီလာပုဂံ' ဟု ထင်ရှားပြီး ဓာတ်ပုံရိုက်ကူးရန် အထူးကောင်းမွန်ပါသည်။": "Known as 'Htila Bagan' because many small ancient brick pagodas are clustered together as in the Bagan area, and especially good for photography.",
 "ဗိုလ်ချုပ်အောင်ဆန်းကြေးရုပ်တု တည်ရှိပြီး ညနေပိုင်းတွင် ကလေးငယ်များနှင့် မိသားစုများ လာရောက်အပန်းဖြေကြပါသည်": "It has a bronze statue of General Aung San, and in the evenings children and families come to relax",
 "ဗိုလ်ချုပ်အောင်ဆန်းကြေးရုပ်တု တည်ရှိပြီး ညနေပိုင်းတွင် ကလေးငယ်များနှင့် မိသားစုများ လာရောက်အပန်းဖြေကြပါသည်။": "It has a bronze statue of General Aung San, and in the evenings children and families come to relax.",
 "ဗုဒ္ဓဂယာရှိ မဟာဗောဓိစေတီတော် ပုံစံတူတည်ထားပြီး အတွင်းပိုင်းတွင် နဂါးရုံဘုရားရုပ်ပွားတော်ကြီးကို မှန်စီရွှေချအလှများဖြင့် ဖူးမျှော်နိုင်ပါသည်": "Built as a replica of the Mahabodhi Pagoda in Bodh Gaya, it has a large Nagayon Buddha image inside, decorated with mirror mosaic and gold leaf, that visitors can pay respects to",
 "ဗုဒ္ဓဂယာရှိ မဟာဗောဓိစေတီတော် ပုံစံတူတည်ထားပြီး အတွင်းပိုင်းတွင် နဂါးရုံဘုရားရုပ်ပွားတော်ကြီးကို မှန်စီရွှေချအလှများဖြင့် ဖူးမျှော်နိုင်ပါသည်။": "Built as a replica of the Mahabodhi Pagoda in Bodh Gaya, it has a large Nagayon Buddha image inside, decorated with mirror mosaic and gold leaf, that visitors can pay respects to.",
 "မနက်စာနှင့် နေ့လယ်စာ သုံးဆောင်သူများဖြင့် စည်ကားသည့် စားသောက်ဆိုင် ဖြစ်ပါသည်။": "A busy restaurant popular with breakfast and lunch diners.",
 "မိတ္ထီလာကန်တော်ကြီး ဆည်ဖို့ပြုပြင်စဉ် ကန်ရေပြင်အလယ်ရှိ ကျွန်းငယ်ပေါ်တွင် တည်ထားကိုးကွယ်ခဲ့သည့် သမိုင်းဝင် စေတီတော်ဖြစ်ပြီး မိုးကောင်းဆုတောင်းပြည့်စေတီတော်နှင့်လည်း ဆက်စပ်ခေါ်ဝေါ်ကြပါသည်။": "A historic pagoda built on a small island in the middle of the lake while the great Meiktila Lake was being repaired and dammed; it is also known as the Moe Kaung wish-fulfilling pagoda.",
 "မိတ္ထီလာကန်တော်ကြီးကို တောင်ကန်နှင့် မြောက်ကန်ဟူ၍ နှစ်ပိုင်းပိုင်းခြား ဆက်သွယ်ဖောက်လုပ်ထားသည့် ကားလမ်းတံတားဖြစ်ပြီး အနီးတွင် သာစည်-မြင်းခြံ မီးရထားလမ်း ကန်ဖြတ်တံတားလည်း ယှဉ်တွဲတည်ရှိပါသည်။": "A road bridge that divides the great Meiktila Lake into the South Lake and the North Lake; the Thazi–Myingyan railway bridge across the lake runs alongside it.",
 "မိတ္ထီလာကန်ဘေးတွင် တည်ရှိပြီး ခရီးသွားများ တည်းခိုနားနေနိုင်သည့် နေရာဖြစ်ပါသည်။": "Located beside Meiktila Lake, a place where travelers can stay and rest.",
 "မိတ္ထီလာကန်အနီးတွင် တည်ရှိပြီး အပန်းဖြေတည်းခိုရန် ဖွင့်လှစ်ထားသည့် ဟိုတယ်ဖြစ်ပါသည်။": "A hotel near Meiktila Lake, open for leisure stays.",
 "မိတ္ထီလာမြို့အနီး ကျေးလက်ဒေသတွင် ရှေးဟောင်းအုတ်စေတီငယ်များ တစ်စုတစ်ဝေးတည်း တည်ရှိနေသည့် ရှေးဟောင်းနယ်မြေ ဖြစ်ပါသည်။": "An ancient site in the countryside near Meiktila where many small ancient brick pagodas stand clustered together.",
 "မိတ္ထီလာမြို့၏ မြို့ကျက်သရေဆောင် စေတီတော်ကြီးဖြစ်ပြီး ဘုရားဖူးများ အများဆုံး လာရောက်ဖူးမျှော်ကြပါသည်": "The city's most prestigious large pagoda, visited by the most pilgrims",
 "မိတ္ထီလာမြို့၏ မြို့ကျက်သရေဆောင် စေတီတော်ကြီးဖြစ်ပြီး ဘုရားဖူးများ အများဆုံး လာရောက်ဖူးမျှော်ကြပါသည်။ ဆီမီးထွန်းညှိပူဇော်ပွဲများကဲ့သို့ ဘာသာရေးပွဲတော်များကိုလည်း ကျင်းပလေ့ရှိပါသည်။": "The city's most prestigious large pagoda, visited by the most pilgrims. Religious festivals such as oil lamp offering ceremonies are also customarily held.",
 "မိတ္ထီလာမြို့၏ မြို့လယ်အထင်ကရ အမှတ်အသားတစ်ခုဖြစ်ပြီး မြို့နယ်စည်ပင်သာယာရေးအဖွဲ့မှ ပုံမှန်ထိန်းသိမ်းပြုပြင် မွမ်းမံလေ့ရှိပါသည်။": "A central landmark of Meiktila that is regularly maintained and renovated by the township development committee.",
 "မိတ္ထီလာမြို့၏ အထင်ကရ စေတီ ၁၀ ဆူစာရင်းတွင် ပါဝင်သည့် ရှေးဟောင်းစေတီတော် ဖြစ်ပါသည်": "An ancient pagoda included in the list of Meiktila's 10 notable pagodas",
 "မိတ္ထီလာမြို့၏ အထင်ကရ စေတီ ၁၀ ဆူစာရင်းတွင် ပါဝင်သည့် ရှေးဟောင်းစေတီတော် ဖြစ်ပါသည်။": "An ancient pagoda included in the list of Meiktila's 10 notable pagodas.",
 "မိသားစုနှင့် အဖွဲ့လိုက် သုံးဆောင်နိုင်ရန် ဖွင့်လှစ်ထားသည့် ကျယ်ဝန်းသန့်ရှင်းသော နာမည်ကြီးဆိုင် ဖြစ်ပါသည်။": "A spacious, clean, well-known restaurant open for families and groups to dine together.",
 "မိုးကုတ်ထမင်းပေါင်း၊ ရှမ်းရိုးရာအစားအစာနှင့် ဒင်းဆမ်းမျိုးစုံ ရရှိနိုင်ပါသည်": "Moe Kaung rice (htamin paung), Shan traditional dishes, and a variety of dim sum are available",
 "မိုးကုတ်ထမင်းပေါင်း၊ ရှမ်းရိုးရာအစားအစာနှင့် ဒင်းဆမ်းမျိုးစုံ ရရှိနိုင်ပါသည်။": "Moe Kaung rice (htamin paung), Shan traditional dishes, and a variety of dim sum are available.",
 "မုန့်မျိုးစုံ၊ ကိတ်မုန့်၊ ကော်ဖီနှင့် အခြားစားဖွယ်စုံ သုံးဆောင်နိုင်ပါသည်": "Assorted pastries, cakes, coffee, and other treats can be enjoyed",
 "မုန့်မျိုးစုံ၊ ကိတ်မုန့်၊ ကော်ဖီနှင့် အခြားစားဖွယ်စုံ သုံးဆောင်နိုင်ပါသည်။": "Assorted pastries, cakes, coffee, and other treats can be enjoyed.",
 "မြန်မာထမင်းဟင်းနှင့် အဆာပြေအစားအစာမျိုးစုံ သုံးဆောင်နိုင်ပါသည်": "Myanmar rice meals and a variety of light snacks can be enjoyed",
 "မြန်မာထမင်းဟင်းနှင့် အဆာပြေအစားအစာမျိုးစုံ သုံးဆောင်နိုင်ပါသည်။": "Myanmar rice meals and a variety of light snacks can be enjoyed.",
 "မြန်မာနိုင်ငံအလယ်ပိုင်းရှိ အင်ဂျင်နီယာပညာရှင်များ မွေးထုတ်ပေးရာ ထင်ရှားသော တက္ကသိုလ်ပရဝုဏ် ဖြစ်ပါသည်": "A well-known university campus that produces engineers for central Myanmar",
 "မြန်မာနိုင်ငံအလယ်ပိုင်းရှိ အင်ဂျင်နီယာပညာရှင်များ မွေးထုတ်ပေးရာ ထင်ရှားသော တက္ကသိုလ်ပရဝုဏ် ဖြစ်ပါသည်။": "A well-known university campus that produces engineers for central Myanmar.",
 "မြန်မာနိုင်ငံအလယ်ပိုင်း၏ အကြီးဆုံး သမိုင်းဝင်ကန်ကြီးဖြစ်ပြီး ရေဝင်ချိန်တွင် မြောက်ကန်ရေကြည်၍ တောင်ကန်ရေနောက်တတ်သည့် ထူးခြားချက်ရှိပါသည်": "The largest historic lake in central Myanmar, with the distinctive feature that at inflow time the North Lake water is clear while the South Lake water turns muddy",
 "မြန်မာနိုင်ငံအလယ်ပိုင်း၏ အကြီးဆုံး သမိုင်းဝင်ကန်ကြီးဖြစ်ပြီး ရေဝင်ချိန်တွင် မြောက်ကန်ရေကြည်၍ တောင်ကန်ရေနောက်တတ်သည့် ထူးခြားချက်ရှိပါသည်။ ညပိုင်းတွင် တံတားနှင့် ကရဝိက်မီးရောင်များဖြင့် လှပပြီး ပွဲတော်ချိန်များတွင် စည်ကားပါသည်။": "The largest historic lake in central Myanmar, with the distinctive feature that at inflow time the North Lake water is clear while the South Lake water turns muddy. At night it is beautiful with the lights of the bridge and the Karaweik, and it is lively during festivals.",
 "မြန်မာနိုင်ငံ၏ တစ်ခုတည်းသော လေကြောင်းနှင့် အာကာသ အင်ဂျင်နီယာပညာရပ်ဆိုင်ရာ အဆင့်မြင့်တက္ကသိုလ် ဖြစ်ပါသည်": "Myanmar's only advanced university for aerospace engineering",
 "မြန်မာနိုင်ငံ၏ တစ်ခုတည်းသော လေကြောင်းနှင့် အာကာသ အင်ဂျင်နီယာပညာရပ်ဆိုင်ရာ အဆင့်မြင့်တက္ကသိုလ် ဖြစ်ပါသည်။": "Myanmar's only advanced university for aerospace engineering.",
 "မြို့မရပ်ကွက် / မြို့မလေးရပ်ကွက်၊ မိတ္ထီလာကန်စပ် (မြို့လယ်တံတားအနီး)": "Myoma / Myoma Lay Quarter, lakeside in Meiktila (near the town-centre bridge)",
 "မြို့လယ်ပိုင်း (မိတ္ထီလာ-ကျောက်ပန်းတောင်း ကားလမ်းမကြီးပေါ်၊ တောင်ကန်နှင့် မြောက်ကန် ဆက်သွယ်ရာနေရာ)": "Town centre (on the Meiktila–Kyaukpadaung main road, where the South Lake and North Lake connect)",
 "မြို့လယ်ပိုင်းတွင် တည်ရှိပြီး စားဖွယ်စုံ တစ်နေရာတည်း ရရှိနိုင်သည့် စားသောက်ဆိုင် ဖြစ်ပါသည်။": "A restaurant in the town centre where a wide variety of food is available in one place.",
 "မြို့လယ်ပိုင်းနှင့် နီးကပ်စွာ တည်ရှိသည့် တည်းခိုရာဟိုတယ် ဖြစ်ပါသည်။": "A hotel close to the town centre.",
 "VVC9+R7F၊ မိတ္ထီလာကန်အရှေ့ဘက် မင်းဝံတောင်ကုန်းပေါ်": "VVC9+R7F, on Min Wun Hill east of Meiktila Lake",
 "ရန်ကုန်-မန္တလေး အမြန်လမ်း ခရီးသွားများ နားနေစားသောက်ရန် ဖွင့်လှစ်ထားသည့် ၂၄ နာရီဖွင့် စားသောက်ဆိုင် ဖြစ်ပါသည်။": "A restaurant open 24 hours for travelers on the Yangon–Mandalay Expressway to rest and eat.",
 "ရှမ်းခေါက်ဆွဲ၊ ကော်ဖီ၊ လက်ဖက်ရည်နှင့် အဆာပြေမုန့်မျိုးစုံ ရရှိနိုင်ပါသည်": "Shan noodles, coffee, tea, and a variety of light snacks are available",
 "ရှမ်းခေါက်ဆွဲ၊ ကော်ဖီ၊ လက်ဖက်ရည်နှင့် အဆာပြေမုန့်မျိုးစုံ ရရှိနိုင်ပါသည်။": "Shan noodles, coffee, tea, and a variety of light snacks are available.",
 "ရှေးဟောင်းသမိုင်းဝင် မိတ္ထီလာကန်တော်ကြီးနှင့် ကပ်လျက်တည်ရှိပြီး ပညာရှိ ဝန်ဇင်းမင်းရာဇာကို ဂုဏ်ပြုအမည်ပေးထားသည့် ဟိုတယ်ဖြစ်ပါသည်။": "A hotel right next to the ancient, historic great Meiktila Lake, named in honor of the wise Wun Zin Min Yaza.",
 "ရှေးအခါက သျှိသျှားကန်၊ မင်္ဂလာကန်ဟု ခေါ်တွင်ခဲ့ပြီး ပုဂံခေတ် အနော်ရထာမင်းနှင့် အလောင်းစည်သူမင်းတို့ အဆက်ဆက် ဆည်ဖို့ပြုပြင်ခဲ့ပါသည်။ အလျား ၇ မိုင်၊ အနံ မိုင်ဝက်ခန့်နှင့် ဧရိယာ ၃.၅ စတုရန်းမိုင် ကျယ်ဝန်းပါသည်။": "It was formerly called Thishathar Lake and Mingala Lake, and was dammed and repaired by successive Bagan-era kings Anawrahta and Alaungsithu. It is 7 miles long, about half a mile wide, and covers 3.5 square miles.",
 "လုပ်ငန်းရှင်များနှင့် ခရီးသွားဧည့်သည်များ တည်းခိုလေ့ရှိသည့် မြို့တွင်းဟိုတယ် ဖြစ်ပါသည်။": "A town hotel where business people and travelling guests often stay.",
 "လူငယ်များနှင့် မိသားစုများ အထူးနှစ်သက်ကြသည့် မြို့တွင်း ကဖေးဆိုင် ဖြစ်ပါသည်။": "A town café especially loved by young people and families.",
 "လွတ်လပ်ရေးဖခင်ကြီး ဗိုလ်ချုပ်အောင်ဆန်းကို ဂုဏ်ပြုသောအားဖြင့် မြို့လယ်ပိုင်းတွင် တည်ဆောက်ထားသည့် အများပြည်သူပိုင် ပန်းခြံဖြစ်ပါသည်။": "A public park built in the town centre in honor of General Aung San, father of independence.",
 "သက္ကရာဇ် ၄၇၄ ခုနှစ်တွင် အလောင်းစည်သူမင်းကြီး မိတ္ထီလာကန်ကို ပြုပြင်ဆည်ဖို့ပြီးနောက် မင်းဝံကုန်းထိပ်၌ စိန်၊ မြ၊ ရွှေ ဆင်းတုတော် ၉ ဆူနှင့် ဓာတ်တော်မွေတော်များ ဌာပနာ၍ တည်ထားခဲ့ပြီး အင်းဝဘုရင် စွာစော်ကဲက ထပ်မံပြုပြင်မွမ်းမံခဲ့ပါသည်။": "In 474 ME, after King Alaungsithu repaired and dammed Meiktila Lake, he enshrined nine gold, emerald and silver Buddha images and sacred relics on top of Minwun Hill and founded the pagoda; it was renovated again by the Inwa king Swa Saw Ke.",
 "သန့်ရှင်းသပ်ရပ်ပြီး တိတ်ဆိတ်အေးချမ်းသည့် ကျောင်းဝင်းပတ်ဝန်းကျင် ရှိပါသည်": "It has a clean, tidy, quiet and peaceful campus environment",
 "သန့်ရှင်းသပ်ရပ်ပြီး တိတ်ဆိတ်အေးချမ်းသည့် ကျောင်းဝင်းပတ်ဝန်းကျင် ရှိပါသည်။": "It has a clean, tidy, quiet and peaceful campus environment.",
 "အပန်းဖြေတည်းခိုနားနေရန် သင့်တော်ပြီး ဝန်ဆောင်မှုကောင်းမွန်သည့် အပန်းဖြေဟိုတယ် ဖြစ်ပါသည်": "A resort hotel suitable for relaxing stays, with good service",
 "အပန်းဖြေတည်းခိုနားနေရန် သင့်တော်ပြီး ဝန်ဆောင်မှုကောင်းမွန်သည့် အပန်းဖြေဟိုတယ် ဖြစ်ပါသည်။": "A resort hotel suitable for relaxing stays, with good service.",
 "အလောင်းစည်သူမင်းကြီး ဖောင်တော်ဖြင့် တိုင်းခန်းလှည့်လည်စဉ် ကန်တော်အရှေ့ဘက်ခြမ်း၌ ဖောင်တော်ဆိုက်ကပ်ရပ်တန့်ရာ နေရာတွင် တည်ထားကိုးကွယ်ခဲ့သော သမိုင်းဝင်စေတီတော် ဖြစ်ပါသည်။": "A historic pagoda founded where the royal barge of King Alaungsithu moored on the eastern side of the lake during a tour of the realm.",
 "၁၉၇၇ ခုနှစ်တွင် မန္တလေးတိုင်းဒေသကောလိပ်အဖြစ် စတင်တည်ထောင်ခဲ့ပြီး ၂၀၀၁ ခုနှစ်တွင် တက္ကသိုလ်အဆင့်သို့ ရောက်ရှိခဲ့သည့် ဝိဇ္ဇာသိပ္ပံတက္ကသိုလ်တစ်ခု ဖြစ်ပါသည်။": "An arts and science university that began as Mandalay Region College in 1977 and was upgraded to university status in 2001.",
 "၁၉၈၆ ခုနှစ်တွင် အစိုးရစက်မှုလက်မှုသိပ္ပံအဖြစ် စတင်ခဲ့ပြီး နည်းပညာတက္ကသိုလ်အဖြစ် အဆင့်မြှင့်တင်ဖွင့်လှစ်ခဲ့သည့် အင်ဂျင်နီယာတက္ကသိုလ် ဖြစ်ပါသည်။": "An engineering university that began as the Government Technical Institute in 1986 and was upgraded to a technological university.",
 "၁၉၉၉ ခုနှစ် / ၂၀၀၁ ခုနှစ်တွင် တည်ထောင်ခဲ့သော မြန်မာနိုင်ငံ၏ စီးပွားရေးတက္ကသိုလ် သုံးခုအနက် တစ်ခုဖြစ်ပြီး မန္တလေးနှင့် နေပြည်တော်နယ်မြေခွဲများလည်း ရှိပါသည်။": "One of Myanmar's three universities of economics, founded in 1999/2001, with branch campuses in Mandalay and Nay Pyi Taw.",
 "၂၀၀၁ ခုနှစ်တွင် စတင်တည်ထောင်ခဲ့ပြီး သတင်းအချက်အလက်နှင့် နည်းပညာ (IT) ပညာရှင်များ မွေးထုတ်ပေးရန် ဖွင့်လှစ်ထားသည့် အစိုးရတက္ကသိုလ် ဖြစ်ပါသည်။": "A government university founded in 2001 to produce information technology (IT) professionals.",
 "၂၀၀၂ ခုနှစ်၊ ဖေဖော်ဝါရီလ ၁၅ ရက်တွင် တည်ထောင်ပြီး ဩဂုတ်လ ၁ ရက်တွင် စတင်ဖွင့်လှစ်ခဲ့သည့် ပညာရေးဝန်ကြီးဌာနလက်အောက်ရှိ အစိုးရနည်းပညာတက္ကသိုလ် ဖြစ်ပါသည်။": "A government technological university under the Ministry of Education, founded on 15 February 2002 and opened on 1 August.",
 "၂၀၁၅ ခုနှစ်တွင် တည်ထားခဲ့သည့် စေတီတော်ဖြစ်ပြီး ဒေသခံများက ဦးသိန်းစိန်ဘုရားဟုလည်း ခေါ်ဆိုကြပါသည်။": "A pagoda founded in 2015, also known locally as U Thein Sein Pagoda."
};
  const EXTRA_MY = {
 "Honey Hotel": "ဟနီဟိုတယ်",
 "Mr. Lin Café": "ဦးလင်း ကဖေး",
 "Lake View": "ကန်မြင်ကွင်း",
 "A1 Motel": "A1 မိုတယ်",
 "Meiktila Resort Hotel": "မိတ္ထီလာ ရီဆောဟိုတယ်",
 "Feel Express Restaurant": "Feel Express စားသောက်ဆိုင်",
 "Pagodas, temples, and religious landmarks from the supplied place list.": "ပေးထားသောနေရာစာရင်းမှ ဘုရား၊ ကျောင်းနှင့် ဘာသာရေးအထင်ကရနေရာများ။",
 "Hotels and accommodation from the supplied place list.": "ပေးထားသောနေရာစာရင်းမှ ဟိုတယ်နှင့် တည်းခိုစရာနေရာများ။",
 "Restaurants and cafes from the supplied place list.": "ပေးထားသောနေရာစာရင်းမှ စားသောက်ဆိုင်နှင့် ကဖေးများ။",
 "Markets and city landmarks from the supplied place list.": "ပေးထားသောနေရာစာရင်းမှ ဈေးများနှင့် မြို့တွင်းအထင်ကရနေရာများ။",
 "Lake, park, and recreation destinations from the supplied place list.": "ပေးထားသောနေရာစာရင်းမှ ကန်၊ ပန်းခြံနှင့် အပန်းဖြေနေရာများ။",
 "Heritage and education locations from the supplied place list.": "ပေးထားသောနေရာစာရင်းမှ အမွေအနှစ်နှင့် ပညာရေးနေရာများ။",
 "Meiktila Lake": "မိတ္ထီလာကန်",
 "Mandalay Region, Myanmar": "မန္တလေးတိုင်းဒေသကြီး၊ မြန်မာ",
 "Meiktila, Mandalay Region, Myanmar": "မိတ္ထီလာ၊ မန္တလေးတိုင်းဒေသကြီး၊ မြန်မာ",
 "Jump directly to lakes, pagodas, civic history, or seasonal cultural festivities.": "ကန်များ၊ ဘုရားများ၊ မြို့သမိုင်း သို့မဟုတ် ရာသီအလိုက် ယဉ်ကျေးမှုပွဲတော်များသို့ တိုက်ရိုက်သွားပါ။",
 "Night-time view of Meiktila Lake": "မိတ္ထီလာကန်၏ ညမြင်ကွင်း",
 "Primary Navigation": "အဓိကမီနူး",
 "Toggle navigation": "မီနူးဖွင့်/ပိတ်ရန်",
 "Aerial view of Meiktila Lake, the causeway, and Karaweik barge": "မိတ္ထီလာကန်၊ ကန်တံတားနှင့် ကရဝိက်ဖောင်တော်တို့၏ လေကြောင်းမှမြင်ကွင်း",
 "Aerial view of Meiktila Lake": "မိတ္ထီလာကန်၏ လေကြောင်းမှမြင်ကွင်း",
 "Aerial View of Meiktila Lake & Peninsula": "မိတ္ထီလာကန်နှင့် ကျွန်းဆွယ်၏ လေကြောင်းမှမြင်ကွင်း",
 "Golden barge-shaped structure (name unverified)": "ရွှေရောင်ဖောင်တော်ပုံသဏ္ဌာန်အဆောက်အအုံ (အမည် အတည်မပြုရသေးပါ)",
 "Loading attractions...": "ကြည့်ရှုစရာနေရာများ ဖွင့်နေသည်...",
 "Filter nearby places": "အနီးနားနေရာများ စစ်ထုတ်ရန်",
 "Phone": "ဖုန်း",
 "← Back to Directory": "← စာရင်းသို့ ပြန်သွားရန်",
 "Loading Landmark...": "နေရာအချက်အလက် ဖွင့်နေသည်...",
 "Landmark": "အထင်ကရနေရာ",
 "Attraction Image": "နေရာဓာတ်ပုံ",
 "Location map": "တည်နေရာမြေပုံ",
 "Close lightbox": "ပုံကြီးကြည့်ခြင်း ပိတ်ရန်",
 "Gallery full view": "ပုံပြခန်း အပြည့်ကြည့်ရန်",
 "© 2026 Meiktila City Explorer — Author: Cho Lae Lae Yin": "© ၂၀၂၆ မိတ္ထီလာမြို့ လမ်းညွှန် — ရေးသားသူ: Cho Lae Lae Yin",
 "This demo stores messages only in this browser; it does not send them to an office. Local messages can be reviewed in the": "ဤ demo သည် မက်ဆေ့ချ်များကို ရုံးသို့ မပို့ဘဲ သိမ်းဆည်းထားပါသည်။ မက်ဆေ့ချ်များကို ဤနေရာတွင် ပြန်ကြည့်နိုင်သည်:",
 "Login": "ဝင်ရောက်ရန်",
 "Account": "အကောင့်",
 "Sign in": "ဝင်ရောက်ရန်",
 "Sign in with your username and password.": "အသုံးပြုသူအမည်နှင့် စကားဝှက်ဖြင့် ဝင်ရောက်ပါ။",
 "Create account": "အကောင့်ဖွင့်ရန်",
 "Create an account to save favourite places and send feedback.": "နှစ်သက်သောနေရာများ သိမ်းဆည်းရန်နှင့် အကြံပြုချက်ပေးရန် အကောင့်ဖွင့်ပါ။",
 "Sign out": "ထွက်ရန်",
 "Username": "အသုံးပြုသူအမည်",
 "3-20 letters, numbers or underscores.": "အင်္ဂလိပ်အက္ခရာ၊ ဂဏန်း သို့မဟုတ် underscore ၃ လုံးမှ ၂၀ လုံးအထိ အသုံးပြုပါ။",
 "Phone number": "ဖုန်းနံပါတ်",
 "Full name": "အမည်အပြည့်အစုံ",
 "Email": "အီးမေးလ်",
 "Password": "စကားဝှက်",
 "Confirm password": "စကားဝှက် ထပ်ရိုက်ပါ",
 "Favourite places": "နှစ်သက်သောနေရာများ",
 "Save as favourite": "နှစ်သက်ရာအဖြစ် သိမ်းရန်",
 "Remove from favourites": "နှစ်သက်ရာစာရင်းမှ ဖယ်ရန်",
 "No favourite places saved yet.": "နှစ်သက်သောနေရာ မသိမ်းရသေးပါ။",
 "Loading saved places…": "သိမ်းထားသောနေရာများကို ဖွင့်နေသည်…",
 "Saved to your account.": "သင့်အကောင့်တွင် သိမ်းပြီးပါပြီ။",
 "Removed from your saved places.": "သိမ်းထားသောနေရာစာရင်းမှ ဖယ်ပြီးပါပြီ။",
 "Enter the email address on your account. We’ll send a password reset link.": "အကောင့်တွင် အသုံးပြုထားသော အီးမေးလ်ကို ထည့်ပါ။ စကားဝှက်ပြန်သတ်မှတ်ရန် link ပို့ပေးပါမည်။",
 "Send reset link": "ပြန်သတ်မှတ်ရန် link ပို့ရန်",
 "Back to sign in": "ဝင်ရောက်ရန်သို့ ပြန်သွားရန်",
 "Could not send the password reset link.": "စကားဝှက်ပြန်သတ်မှတ်ရန် link မပို့နိုင်ပါ။",
 "Could not reach the login service.": "အကောင့်ဝင်ခြင်းဝန်ဆောင်မှုကို ချိတ်ဆက်မရပါ။",
 "Incorrect username or password.": "အသုံးပြုသူအမည် သို့မဟုတ် စကားဝှက် မှားနေပါသည်။",
 "Enter the username you registered with.": "အကောင့်ဖွင့်စဉ် အသုံးပြုခဲ့သော username ကို ထည့်ပါ။",
 "This username is already taken.": "ဤ username ကို အသုံးပြုပြီးဖြစ်သည်။",
 "This phone number is already registered.": "ဤဖုန်းနံပါတ်ကို စာရင်းသွင်းပြီးဖြစ်သည်။",
 "Enter a phone number with 7-15 digits.": "ဂဏန်း ၇ လုံးမှ ၁၅ လုံးပါသော ဖုန်းနံပါတ် ထည့်ပါ။",
 "Use 3-20 letters, numbers or underscores.": "အင်္ဂလိပ်စာလုံး၊ ဂဏန်း သို့မဟုတ် underscore ၃ မှ ၂၀ လုံး သုံးပါ။",
 "Account registration is temporarily unavailable. Please try again later.": "အကောင့်ဖွင့်၍ မရသေးပါ။ ခဏကြာမှ ထပ်ကြိုးစားပါ။",
 "A spacious, green campus offering arts and science degree programmes.": "ကျယ်ဝန်းစိမ်းလန်းသော ကျောင်းဝင်းရှိ ဝိဇ္ဇာနှင့် သိပ္ပံပညာရပ်ဆိုင်ရာ တက္ကသိုလ်ကြီး ဖြစ်ပါသည်။",
 "This email, username or phone is already registered. Use your existing account or different details.": "ဤအီးမေးလ်၊ username သို့မဟုတ် ဖုန်းနံပါတ်ကို စာရင်းသွင်းပြီးဖြစ်သည်။ ရှိပြီးသားအကောင့်ဖြင့် ဝင်ပါ သို့မဟုတ် အခြားအချက်အလက်များ သုံးပါ။",
 "We couldn't create your account. Please check your details and try again.": "အကောင့်ဖွင့်၍ မရပါ။ အချက်အလက်များကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။",
 "Account created. Check your email inbox to confirm your address, then sign in.": "အကောင့်ဖွင့်ပြီးပါပြီ။ အီးမေးလ်ကို အတည်ပြုပြီးမှ ဝင်ရောက်ပါ။",
 "Could not create the account.": "အကောင့်ဖွင့်၍ မရပါ။",
 "Could not create the account. Check your details and try again.": "အကောင့်ဖွင့်၍ မရပါ။ အချက်အလက်များကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။",
 "Could not update the password. Please try again.": "စကားဝှက်ပြောင်း၍ မရပါ။ ထပ်မံကြိုးစားပါ။",
 "Saved places are unavailable. Apply the user favorites database migration to enable this feature.": "နှစ်သက်ရာနေရာများ မရနိုင်ပါ။ အသုံးပြုသူအကြိုက်နေရာ migration ကို အသုံးပြုနိုင်ရန် ထည့်သွင်းပါ။",
 "Favourite saving is not available until the user-favorites database migration is applied.": "အကြိုက်နေရာသိမ်းဆည်းမှုကို database migration ထည့်သွင်းပြီးမှ အသုံးပြုနိုင်ပါမည်။",
 "Account favourites require the configured sign-in service.": "အကြိုက်နေရာသိမ်းရန် အကောင့်ဝင်ခြင်းဝန်ဆောင်မှု လိုအပ်ပါသည်။",
 "Only Gmail addresses (name@gmail.com) are accepted.": "Gmail လိပ်စာ (name@gmail.com) ကိုသာ လက်ခံပါသည်။",
 "At least 8 characters with an uppercase letter, a lowercase letter and a number.": "အနည်းဆုံး ၈ လုံး၊ အင်္ဂလိပ်စာလုံးအကြီး၊ အသေးနှင့် ဂဏန်း ပါရပါမည်။",
 "Please enter a valid Gmail address (for example name@gmail.com).": "မှန်ကန်သော Gmail လိပ်စာ (ဥပမာ name@gmail.com) ထည့်ပါ။",
 "Passwords do not match.": "စကားဝှက် နှစ်ခု မတူပါ။",
 "Please enter your name.": "အမည် ထည့်ပါ။",
 "Account created. Check your Gmail inbox to confirm your address, then sign in.": "အကောင့်ဖွင့်ပြီးပါပြီ။ Gmail ထဲရှိ အတည်ပြုစာကို နှိပ်ပြီးမှ ဝင်ရောက်ပါ။",
 "Too many failed attempts. Please wait 30 seconds.": "မအောင်မြင်မှု များလွန်းသည်။ ၃၀ စက္ကန့် စောင့်ပါ။",
 "Incorrect email or password.": "အီးမေးလ် သို့မဟုတ် စကားဝှက် မှားနေပါသည်။",
 "Signed in as": "ဝင်ရောက်ထားသူ",
 "Role": "အဆင့်",
 "User": "အသုံးပြုသူ",
 "Administrator": "စီမံခန့်ခွဲသူ",
 "Open Admin Dashboard": "စီမံခန့်ခွဲသူ စာမျက်နှာသို့",
 "Please sign in to send us a message.": "မက်ဆေ့ချ်ပို့ရန် အရင်ဝင်ရောက်ပါ။",
 "Sign in to send message": "မက်ဆေ့ချ်ပို့ရန် ဝင်ရောက်ပါ",
 "Sign in or create an account to contact us. This keeps the inbox free of spam.": "ဆက်သွယ်ရန် ဝင်ရောက်ပါ သို့မဟုတ် အကောင့်ဖွင့်ပါ။ Spam မဝင်စေရန် ဖြစ်ပါသည်။",
 "Show password": "စကားဝှက် ပြရန်",
 "I agree that my name and email are stored to run my account.": "အကောင့်အသုံးပြုရန် ကျွန်ုပ်၏အမည်နှင့် အီးမေးလ်ကို သိမ်းဆည်းခြင်းကို သဘောတူပါသည်။",
 "Please tick the box to continue.": "ဆက်လက်ရန် အကွက်ကို အမှန်ခြစ်ပါ။",
 "Forgot password?": "စကားဝှက် မေ့နေပါသလား။",
 "Please enter a valid email address.": "မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပါ။",
 "If this email has an account, a password reset link has been sent.": "ဤအီးမေးလ်ဖြင့် အကောင့်ရှိပါက စကားဝှက်ပြန်သတ်မှတ်ရန် link ပို့ပေးထားပါသည်။",
 "New password": "စကားဝှက်အသစ်",
 "Save new password": "စကားဝှက်အသစ် သိမ်းရန်",
 "Strength: Weak": "အင်အား: အားနည်း",
 "Strength: Medium": "အင်အား: အလယ်အလတ်",
 "Strength: Strong": "အင်အား: ခိုင်ခံ့",
 "This account does not have administrator access.": "ဤအကောင့်သည် စီမံခန့်ခွဲသူ အခွင့်အရေး မရှိပါ။",
 "Your message is sent to the Meiktila City Explorer team. We will reply to the email address you signed in with.": "သင့်မက်ဆေ့ချ်ကို Meiktila City Explorer အဖွဲ့ထံ ပို့ပေးပါမည်။ ဝင်ရောက်ထားသည့် အီးမေးလ်သို့ ပြန်ကြားပါမည်။",
 "A lakeside city at the crossroads of central Myanmar.": "မြန်မာနိုင်ငံအလယ်ပိုင်း လမ်းဆုံတွင် တည်ရှိသော ကန်ဘေးမြို့လေး။",
 "Meiktila is a city in the Mandalay Region of central Myanmar, built on the banks of Meiktila Lake. It is the seat of Meiktila District and Meiktila Township, and it sits where the Yangon–Mandalay, Bagan–Taunggyi and Meiktila–Myingyan routes meet. The name comes from Mithila, an ancient kingdom of India.": "မိတ္ထီလာသည် မန္တလေးတိုင်းဒေသကြီး၊ မြန်မာနိုင်ငံအလယ်ပိုင်းရှိ မိတ္ထီလာကန်ကမ်းပေါ်တွင် တည်ရှိသောမြို့ဖြစ်သည်။ မိတ္ထီလာခရိုင်နှင့် မြို့နယ်၏ စီမံခန့်ခွဲရေးမြို့ဖြစ်ပြီး ရန်ကုန်–မန္တလေး၊ ပုဂံ–တောင်ကြီးနှင့် မိတ္ထီလာ–မြင်းခြံ လမ်းကြောင်းများ ဆုံရာတွင် ရှိသည်။ မိတ္ထီလာအမည်သည် ရှေးခေတ်အိန္ဒိယနိုင်ငံရှိ မိထိလာနိုင်ငံအမည်မှ လာသည်။",
 "About 177,000 people live in the city (2021). The wider township had 309,663 residents at the 2014 census. The town lies roughly 244 metres above sea level.": "မြို့တွင် လူဦးရေ ၁၇၇,၀၀၀ ခန့် (၂၀၂၁) နေထိုင်ပြီး မြို့နယ်တစ်ခုလုံး၏ လူဦးရေမှာ ၂၀၁၄ သန်းခေါင်စာရင်းအရ ၃၀၉,၆၆၃ ဦး ဖြစ်သည်။ မြို့သည် ပင်လယ်ရေမျက်နှာပြင်အထက် မီတာ ၂၄၄ ခန့်တွင် တည်ရှိသည်။",
 "A Thousand-Year-Old Reservoir": "နှစ်ပေါင်းတစ်ထောင်ခန့် သက်တမ်းရှိသော ရေလှောင်ကန်",
 "Meiktila Lake is a man-made reservoir that has supplied irrigation and drinking water for about a thousand years. It is roughly 11 km (7 miles) long, about 0.8 km (half a mile) wide and covers around 9 km² (3.5 square miles). A road bridge divides it into the North Lake and the South Lake.": "မိတ္ထီလာကန်သည် လူလုပ်ရေလှောင်ကန်ဖြစ်ပြီး နှစ်ပေါင်းတစ်ထောင်ခန့် စိုက်ပျိုးရေနှင့် သောက်သုံးရေ ထောက်ပံ့ပေးခဲ့သည်။ အလျား ၁၁ ကီလိုမီတာ (၇ မိုင်) ခန့်၊ အနံ ၀.၈ ကီလိုမီတာ (မိုင်တစ်ဝက်) ခန့်ရှိပြီး ဧရိယာ ၉ စတုရန်းကီလိုမီတာ (၃.၅ စတုရန်းမိုင်) ခန့် ကျယ်ဝန်းသည်။ ကန်ကို ကားတံတားတစ်စင်းက မြောက်ကန်နှင့် တောင်ကန်ဟု နှစ်ပိုင်းခွဲထားသည်။",
 "Tradition credits the Bagan-era kings Anawrahta and Alaungsithu with repairing and enlarging the lake. Alaungsithu is said to have founded Phaung Daw U Pagoda on the east shore where his royal barge landed, and its festival is held every Tawthalin.": "ရိုးရာအယူအဆအရ ပုဂံခေတ်ဘုရင်များဖြစ်သော အနော်ရထာနှင့် အလောင်းစည်သူတို့က ကန်ကို ပြုပြင်ချဲ့ထွင်ခဲ့သည်ဟု ဆိုသည်။ အလောင်းစည်သူသည် ဖောင်တော်ဆိုက်ရာ ကန်အရှေ့ဘက်ကမ်းတွင် ဖောင်တော်ဦးဘုရားကို တည်ခဲ့သည်ဟု ဆိုပြီး ဘုရားပွဲတော်ကို နှစ်စဉ် တော်သလင်းလတွင် ကျင်းပသည်။",
 "Pagodas and Festivals": "ဘုရားများနှင့် ပွဲတော်များ",
 "Shwe Myin Tin Pagoda stands on the east side of the lake, Antaku Pagoda rises from a pier in the water, and Nagayon Mahabodhi Pagoda is modelled on the Mahabodhi Temple at Bodh Gaya. Each year in Tawthalin a Buddha-worship festival and the traditional Myanmar boat race take place on the lake.": "ရွှေမြင်တင်ဘုရားသည် ကန်အရှေ့ဘက်တွင် တည်ရှိပြီး အန္တကူဘုရားသည် ရေထဲရှိ တံတားတိုင်ပေါ်တွင် တည်ရှိသည်။ နဂါးရုံ မဟာဗောဓိဘုရားသည် ဗုဒ္ဓဂယာမဟာဗောဓိဘုရားကို ပုံတူပြုတည်ဆောက်ထားသည်။ နှစ်စဉ် တော်သလင်းလတွင် ဗုဒ္ဓပူဇော်ပွဲနှင့် ရိုးရာမြန်မာ လှေပြိုင်ပွဲတို့ကို ကန်ပေါ်တွင် ကျင်းပသည်။",
 "Aerial view of Myanmar Aerospace Engineering University": "မြန်မာနိုင်ငံ လေကြောင်းအင်ဂျင်နီယာတက္ကသိုလ်၏ လေကြောင်းမှမြင်ကွင်း",
 "History and Education": "သမိုင်းနှင့် ပညာရေး",
 "In early 1945 Meiktila was the scene of the Battle of Meiktila, a major engagement of the Burma campaign in which Allied forces under William Slim took the town. Today it is also a university town: Myanmar Aerospace Engineering University, the country's main aerospace engineering university, is here, along with the economics, technology and computer universities listed on this site.": "၁၉၄၅ ခုနှစ်အစောပိုင်းတွင် မိတ္ထီလာသည် မြန်မာ့စစ်ဆင်ရေး၏ အရေးပါသော မိတ္ထီလာတိုက်ပွဲ ဖြစ်ပွားရာနေရာ ဖြစ်ခဲ့ပြီး ဝီလျံ စလင်း ဦးဆောင်သော မဟာမိတ်တပ်များက မြို့ကို သိမ်းပိုက်ခဲ့သည်။ ယနေ့ မိတ္ထီလာသည် တက္ကသိုလ်မြို့လည်း ဖြစ်သည်။ နိုင်ငံ၏ အဓိက လေကြောင်းအင်ဂျင်နီယာတက္ကသိုလ်ဖြစ်သော မြန်မာနိုင်ငံ လေကြောင်းအင်ဂျင်နီယာတက္ကသိုလ်နှင့် ဤ ဝက်ဘ်ဆိုက်တွင် ဖော်ပြထားသော စီးပွားရေး၊ နည်းပညာ၊ ကွန်ပျူတာ တက္ကသိုလ်များ ရှိသည်။"
};
  Object.assign(MYANMAR, EXTRA_MY);
  const ENGLISH = Object.keys(MYANMAR).reduce((result, english) => {
    result[MYANMAR[english]] = english;
    return result;
  }, {});
  Object.assign(ENGLISH, {
 "မိတ္ထီလာ": "Meiktila",
 "မြို့လေ့လာရေး": "City Explorer",
 "The Floral Breeze Wunzin Hotel (ဝန်ဇင်းဟိုတယ်)": "The Floral Breeze Wunzin Hotel",
 "ကျယ်ဝန်းစိမ်းလန်းပြီး ဝိဇ္ဇာနှင့် သိပ္ပံဘွဲ့ (B.A, B.Sc, Honours, Master, M.Res) များ သင်ကြားပေးနေသည့် အထက်မြန်မာပြည်၏ အဓိကတက္ကသိုလ်ကြီးတစ်ခု ဖြစ်ပါသည်။": "A large, green campus and one of Upper Myanmar's main universities, teaching arts and science degrees (B.A, B.Sc, Honours, Master, M.Res).",
 "ကွန်ပျူတာတက္ကသိုလ် မိတ္ထီလာ (CU Meiktila)": "Computer University, Meiktila (CU Meiktila)",
 "စီးပွားရေးပညာ၊ စာရင်းအင်းပညာနှင့် ဝါဏိဇ္ဇဗေဒ ဘွဲ့ကြို၊ ဒီပလိုမာနှင့် MBA, MPA, MAS, MBF, MDevS မဟာဘွဲ့သင်တန်းများ ဖွင့်လှစ်သင်ကြားပေးပါသည်": "Offers bachelor's, diploma and master's programmes (MBA, MPA, MAS, MBF, MDevS) in economics, statistics and commerce",
 "စီးပွားရေးပညာ၊ စာရင်းအင်းပညာနှင့် ဝါဏိဇ္ဇဗေဒ ဘွဲ့ကြို၊ ဒီပလိုမာနှင့် MBA, MPA, MAS, MBF, MDevS မဟာဘွဲ့သင်တန်းများ ဖွင့်လှစ်သင်ကြားပေးပါသည်။": "Offers bachelor's, diploma and master's programmes (MBA, MPA, MAS, MBF, MDevS) in economics, statistics and commerce.",
 "တော်ဝင်နန်း ခန်းမနှင့် စားသောက်ဆိုင် (Taw Win Nan)": "Royal Palace Hall and Restaurant (Taw Win Nan)",
 "နည်းပညာတက္ကသိုလ် မိတ္ထီလာ (TU Meiktila)": "Technological University, Meiktila (TU Meiktila)",
 "နန်းတော်ကုန်းရပ်ကွက်၊ ကန်ပတ်လမ်းအနီး (Plus Code: VVH2+7W8)": "Nandawgon Quarter, near the lake road (Plus Code: VVH2+7W8)",
 "မင်္ဂလာထီလာဟိုတယ် (Mingalar Htila Hotel)": "Mingalar Htila Hotel",
 "မိတ္ထီလာကန် ရေပြင်ရှုခင်း (Lake View) ကို ကြည့်ရှုအပန်းဖြေနိုင်ရန် ဖွင့်လှစ်ထားသည့် ကန်စပ်စားသောက်ဆိုင် ဖြစ်ပါသည်။": "A lakeside restaurant open for relaxing with views over Meiktila Lake (Lake View).",
 "မိတ္ထီလာစီးပွားရေးတက္ကသိုလ် (MUE)": "Meiktila University of Economics (MUE)",
 "မိတ္ထီလာတက္ကသိုလ် (Meiktila University)": "Meiktila University",
 "မြို့လယ်ပိုင်း၊ ကန်တော်အနီး (VVH2+3R4, မိတ္ထီလာမြို့)": "Town centre, near the lake (VVH2+3R4, Meiktila)"
});
  Object.assign(ENGLISH, EXTRA_EN);
  let currentLanguage = 'en';
  let languageObserver = null;

  function preferredLanguage() {
    const urlLanguage = new URLSearchParams(window.location.search).get('lang');
    if (urlLanguage === 'en' || urlLanguage === 'my') return urlLanguage;
    try {
      return localStorage.getItem(LANGUAGE_KEY) === 'my' ? 'my' : 'en';
    } catch (err) {
      return 'en';
    }
  }

  const NORM_CACHE = {};
  function normKey(value) {
    return value.replace(/[\u200b\u200c\u200d\ufeff]/g, '').replace(/\s+/g, ' ').replace(/[\u104b.\u2026\s]+$/, '').trim();
  }
  function normMap(language) {
    if (!NORM_CACHE[language]) {
      const source = language === 'my' ? MYANMAR : ENGLISH;
      NORM_CACHE[language] = Object.keys(source).reduce((map, key) => { map[normKey(key)] = source[key]; return map; }, {});
    }
    return NORM_CACHE[language];
  }
  function fuzzyTranslation(value, language) {
    const map = normMap(language);
    const stop = language === 'my' ? '\u104b' : '.';
    const endsStop = /[\u104b.]$/.test(value);
    const core = (part) => {
      const hit = map[normKey(part)];
      return hit ? normKey(hit) : null;
    };
    let hit = core(value);
    if (hit) return endsStop ? hit + stop : hit;
    const plus = value.match(/^(.*?)\s*(\(Plus Code:[^)]*\))\s*$/);
    if (plus) {
      const head = core(plus[1]);
      if (head) return head + ' ' + plus[2];
    }
    const parts = value.split(language === 'my' ? ', ' : '\u104a').map((p) => p.trim()).filter(Boolean);
    if (parts.length > 1) {
      const done = parts.map(core);
      if (done.every(Boolean)) return done.join(language === 'my' ? '\u104a ' : ', ');
    }
    return null;
  }

  function translatedText(text, language) {
    const trimmed = text.trim();
    if (language === 'my') {
      const count = trimmed.match(/^Showing (\d+) of (\d+) attractions$/);
      if (count) return text.replace(trimmed, `နေရာ ${count[1]} ခုအနက် ${count[2]} ခုကို ပြနေသည်`);
      const coordinates = trimmed.match(/^Coordinates: (.+)$/);
      if (coordinates) return text.replace(trimmed, `တည်နေရာကိုဩဒိနိတ်: ${coordinates[1]}`);
      const greeting = trimmed.match(/^Welcome back, (.+)$/);
      if (greeting) return text.replace(trimmed, `ပြန်လည်ကြိုဆိုပါသည်၊ ${greeting[1]}`);
    }
    const translation = (language === 'my' ? MYANMAR[trimmed] : ENGLISH[trimmed]) || fuzzyTranslation(trimmed, language);
    if (!translation) return text;
    const start = text.match(/^\s*/)[0];
    const end = text.match(/\s*$/)[0];
    return start + translation + end;
  }

  function translateElement(element, language) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const next = translatedText(node.nodeValue, language);
      if (next !== node.nodeValue) node.nodeValue = next;
    }

    element.querySelectorAll('[placeholder], [title], [aria-label], img[alt]').forEach((item) => {
      ['placeholder', 'title', 'aria-label', 'alt'].forEach((attribute) => {
        if (item.hasAttribute(attribute)) {
          item.setAttribute(attribute, translatedText(item.getAttribute(attribute), language));
        }
      });
    });
  }

  function setLanguage(language) {
    if (languageObserver) languageObserver.disconnect();
    currentLanguage = language === 'my' ? 'my' : 'en';
    document.documentElement.lang = currentLanguage === 'my' ? 'my' : 'en';
    document.body.classList.toggle('language-myanmar', currentLanguage === 'my');
    translateElement(document.body, currentLanguage);
    const toggle = document.getElementById('language-toggle');
    if (toggle) {
      toggle.textContent = currentLanguage === 'my' ? 'မြန်မာ / အင်္ဂလိပ်' : 'Myanmar / English';
      toggle.setAttribute('aria-label', currentLanguage === 'en' ? 'မြန်မာဘာသာသို့ ပြောင်းရန်' : 'အင်္ဂလိပ်ဘာသာသို့ ပြောင်းရန်');
      toggle.setAttribute('aria-pressed', String(currentLanguage === 'my'));
    }
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch (err) {
      // The lang query parameter still carries the selection between pages.
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', currentLanguage);
    window.history.replaceState(null, '', url.href);
    if (languageObserver) {
      window.requestAnimationFrame(() => {
        if (languageObserver) {
          languageObserver.observe(document.body, { childList: true, subtree: true });
        }
      });
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLanguage() {
    return currentLanguage;
  }

  function localizedPlaceText(item, field) {
    if (currentLanguage !== 'my') {
      const value = item[field] || '';
      const sourceKey = item.source_key || item.id || '';
      const curated = {
        'shwe-myin-tin-pagoda:address': 'Min Wun Hill, east of Meiktila Lake',
        'phaung-daw-oo-pagoda:address': 'Phaung Daw Oo Pagoda, NH26, Meiktila',
        'nagarayon-mahabodhi-pagoda:address': 'Nantaw Kone Ward, near Kan Pat Road, Meiktila',
        'tea-for-you-meiktila:short_description': 'Bubble tea, milk tea, cold drinks, Korean meals, noodles, and popular snacks are available.',
        'pan-nu-yaung-restaurant:short_description': 'A restaurant serving a variety of dishes, coffee, ice cream, cold drinks, and made-to-order birthday cakes. Delivery is available.',
        'mr-lin-cafe:short_description': 'Open daily from 6:00 AM to 11:00 PM, serving coffee, tea, juice, meals, burgers, snacks, and desserts.',
        'meiktila-university:short_description': 'A spacious, green campus offering arts and science degree programmes.',
        'pan-nu-yaung-restaurant:name': 'Pan Nu Yaung Restaurant',
        'mr-lin-cafe:name': 'Mr. Lin Cafe'
      };
      if (curated[`${sourceKey}:${field}`]) return curated[`${sourceKey}:${field}`];
      return translatedText(String(value), 'en');
    }
    if (field === 'short_description') {
      if ((item.source_key || item.id) === 'meiktila-university') {
        return 'ကျယ်ဝန်းစိမ်းလန်းသော ကျောင်းဝင်းရှိ ဝိဇ္ဇာနှင့် သိပ္ပံပညာရပ်ဆိုင်ရာ တက္ကသိုလ်ကြီး ဖြစ်ပါသည်။';
      }
      return item.burmese_description || item[field] || '';
    }
    const myanmarField = `burmese_${field}`;
    return item[myanmarField] || item[field] || '';
  }

  function localizedPlaceName(item) {
    return localizedPlaceText(item, 'name');
  }

  function searchablePlaceText(value) {
    const text = String(value == null ? '' : value);
    return [text, translatedText(text, 'en'), translatedText(text, 'my')]
      .filter(Boolean)
      .join(' ');
  }

  function englishPlaceName(value) {
    const text = String(value == null ? '' : value).trim();
    return translatedText(text, 'en') || text;
  }

  function icon(name) {
    return ICONS[name] || ICONS['bi-compass'];
  }

  function createFallbackSvg(label) {
    const safeLabel = escapeHtml(label || 'Meiktila City Explorer').slice(0, 42);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#09333e"/>
            <stop offset="58%" stop-color="#0f4c5c"/>
            <stop offset="100%" stop-color="#196b80"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#sky)"/>
        <circle cx="640" cy="125" r="52" fill="#d99b26" opacity="0.88"/>
        <path d="M0 340 Q200 300 400 335 T800 325 L800 500 L0 500 Z" fill="#072831" opacity="0.85"/>
        <path d="M0 375 Q220 355 420 380 T800 370" fill="none" stroke="#d99b26" stroke-width="3" opacity="0.5"/>
        <path d="M350 325 L400 175 L450 325 Z" fill="#d99b26" opacity="0.92"/>
        <rect x="394" y="145" width="12" height="35" fill="#d99b26"/>
        <text x="400" y="438" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600">${safeLabel}</text>
      </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function applyImageFallback(imgElement, label) {
    if (!imgElement || imgElement.dataset.fallbackApplied === '1') return;
    imgElement.dataset.fallbackApplied = '1';
    imgElement.src = createFallbackSvg(label || imgElement.alt || 'Meiktila Landmark');
  }

  function bindAllImageFallbacks(root) {
    const scope = root || document;
    scope.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound === '1') return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', () => applyImageFallback(img, img.alt));
      if (img.complete && img.naturalWidth === 0) {
        applyImageFallback(img, img.alt);
      }
    });
  }

  function showDataError(error) {
    const main = document.querySelector('main');
    if (!main) return;
    let banner = main.querySelector('.data-load-error');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'alert alert-danger data-load-error';
      banner.setAttribute('role', 'alert');
      main.prepend(banner);
    }
    banner.textContent = `Could not load the site data. ${error && error.message ? error.message : 'Please try again later.'}`;
  }

  function showLocalDataNotice() {
    const main = document.querySelector('main');
    if (!main || main.querySelector('.local-data-notice')) return;
    const banner = document.createElement('div');
    banner.className = 'alert alert-info local-data-notice';
    banner.setAttribute('role', 'status');
    banner.textContent = 'Demo mode: changes are stored in this browser only. Configure Supabase to share data across visitors and devices.';
    main.prepend(banner);
  }

  function showToast(message, type) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast-' + type : '');
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <button type="button" class="modal-close" aria-label="Dismiss">&times;</button>
    `;

    const dismiss = () => toast.remove();
    toast.querySelector('button').addEventListener('click', dismiss);
    container.appendChild(toast);
    setTimeout(dismiss, 4200);
  }

  function getActivePage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  function renderLayoutShell() {
    const active = getActivePage();
    const headerHost = document.getElementById('site-header');
    const footerHost = document.getElementById('site-footer');

    if (headerHost) {
      const navItems = [
        { href: 'index.html', label: 'Home' },
        { href: 'attractions.html', label: 'Attractions' },
        { href: 'nearby.html', label: 'Nearby' },
        { href: 'about.html', label: 'About' },
        { href: 'login.html', label: 'Login' }
      ];

      headerHost.className = 'site-header';
      headerHost.innerHTML = `
        <div class="container">
          <nav class="navbar" aria-label="Primary Navigation">
            <a class="brand" href="index.html">
              <span class="brand-mark"><svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true" focusable="false"><path d="M24 4l3 6h-6z" fill="#0b4f5c"/><path d="M24 9c3 3 4 7 4 11h-8c0-4 1-8 4-11z" fill="#0b4f5c"/><rect x="20" y="20" width="8" height="10" fill="#0b4f5c"/><path d="M10 32h28v3H10z" fill="#0b4f5c"/><path d="M6 38c4-3 7-3 9 0s6 3 9 0 6-3 9 0 6 3 9 0" fill="none" stroke="#0b4f5c" stroke-width="2.4" stroke-linecap="round"/><path d="M8 43c4-3 7-3 9 0s6 3 9 0 6-3 9 0 6 3 8 0" fill="none" stroke="#0b4f5c" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg></span>
              <span>မိတ္ထီလာ<br><small>မြို့လေ့လာရေး</small></span>
            </a>
            <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Toggle navigation">
              ${icon('bi-menu')}
            </button>
            <ul class="nav-links" id="nav-links">
              ${navItems
                .map((item) => {
                  const isCurrent =
                    active === item.href ||
                    (item.href === 'attractions.html' && active === 'attraction-details.html');
                  const classes = [isCurrent ? 'active' : '', item.isAdmin ? 'nav-admin' : '']
                    .filter(Boolean)
                    .join(' ');
                  return `<li><a href="${item.href}" class="${classes}">${escapeHtml(item.label)}</a></li>`;
                })
                .join('')}
            </ul>
            <button type="button" class="language-toggle" id="language-toggle" aria-label="Switch language">Myanmar / English</button>
          </nav>
        </div>
      `;

      const toggleBtn = document.getElementById('nav-toggle');
      const navLinks = document.getElementById('nav-links');
      if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', () => {
          const isOpen = navLinks.classList.toggle('open');
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }

      // Public visitors see no Admin link; signed-in administrators do. "Login" becomes "Account" once signed in.
      try {
        const cfg = window.MEIKTILA_SUPABASE_CONFIG;
        if (cfg && cfg.url && window.supabase && window.supabase.createClient) {
          const adminLinks = document.querySelectorAll('a[href="admin.html"]');
          adminLinks.forEach((a) => { (a.closest('li') || a).style.display = 'none'; });
          const sb = window.supabase.createClient(cfg.url, cfg.anonKey);
          sb.auth.getSession().then(async (r) => {
            const session = r.data && r.data.session;
            const link = document.querySelector('#nav-links a[href="login.html"]');
            if (!session) return;
            if (link) link.textContent = 'Account';
            const row = await sb.from('admin_users').select('user_id').eq('user_id', session.user.id).maybeSingle();
            if (row.data && row.data.user_id) adminLinks.forEach((a) => { (a.closest('li') || a).style.display = ''; });
          }).catch(() => {});
        }
      } catch (err) { /* nav stays public */ }
      document.getElementById('language-toggle').addEventListener('click', () => {
        setLanguage(currentLanguage === 'en' ? 'my' : 'en');
      });
    }

    if (footerHost) {
      footerHost.className = 'site-footer';
      footerHost.innerHTML = `
        <div class="container footer-photo-strip">
          <div class="footer-photo-heading">
            <h3>Home Highlights</h3>
            <p>Explore Meiktila through photographs from this collection.</p>
          </div>
          <div class="footer-photo-grid">
            <a href="attraction-details.html?key=meiktila-lake-bridge&amp;from=home"><img src="images/sn.jpg" alt="Meiktila Lake Causeway"><span>Meiktila Lake Causeway</span></a>
            <a href="attraction-details.html?key=phaung-daw-oo-pagoda&amp;from=home"><img src="images/karaweik-view.jpg" alt="Golden barge-shaped structure (name unverified)"><span>Golden barge-shaped structure</span></a>
            <a href="attraction-details.html?key=antaku-lake-pagoda&amp;from=home"><img src="images/lake-pagoda-causeway.jpg" alt="Pagoda and causeway over the lake"><span>Pagoda and causeway over the lake</span></a>
            <a href="attraction-details.html?key=meiktila-lake&amp;from=home"><img src="images/night-festival.jpg" alt="Night-time view of Meiktila Lake"><span>Night-time view of Meiktila Lake</span></a>
          </div>
        </div>
        <div class="container">
          <div class="footer-grid">
            <div>
              <h4>Meiktila City Explorer</h4>
              <p>Explore local photographs and map references for Meiktila, Mandalay Region, Myanmar.</p>
              <span class="badge badge-gold">City map reference: 20.8814° N, 95.8619° E</span>
            </div>
            <div>
              <h4>Explore</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="attractions.html">Attractions Directory</a></li>
                <li><a href="nearby.html">Nearby Hotels &amp; Dining</a></li>
                <li><a href="about.html">History &amp; Geography</a></li>
              </ul>
            </div>
            <div>
              <h4>Visitor Services</h4>
              <ul class="footer-links">
                <li><a href="contact.html">Visitor Questions</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} Meiktila City Explorer &mdash; Author: Cho Lae Lae Yin</span>
            <span>Map data &amp; location references: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></span>
          </div>
        </div>
      `;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderLayoutShell();
    bindAllImageFallbacks(document);
    currentLanguage = preferredLanguage();
    setLanguage(currentLanguage);

    languageObserver = new MutationObserver((changes) => {
      languageObserver.disconnect();
      changes.forEach((change) => {
        change.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) translateElement(node, currentLanguage);
          else if (node.nodeType === Node.TEXT_NODE) {
            node.nodeValue = translatedText(node.nodeValue, currentLanguage);
          }
        });
      });
      window.requestAnimationFrame(() => {
        if (languageObserver) {
          languageObserver.observe(document.body, { childList: true, subtree: true });
        }
      });
    });
    languageObserver.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('click', (event) => {
      const anchor = event.target.closest && event.target.closest('a[href]');
      if (!anchor || anchor.target === '_blank') return;
      const href = anchor.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
      const destination = new URL(href, window.location.href);
      if (destination.protocol === 'file:' || destination.origin === window.location.origin) {
        destination.searchParams.set('lang', currentLanguage);
        anchor.href = destination.href;
      }
    }, true);
  });

  global.MeiktilaUI = {
    escapeHtml,
    icon,
    getLanguage,
    t: (text) => translatedText(String(text || ''), currentLanguage),
    localizedPlaceName,
    localizedPlaceText,
    searchablePlaceText,
    englishPlaceName,
    createFallbackSvg,
    applyImageFallback,
    bindAllImageFallbacks,
    showToast,
    showDataError,
    showLocalDataNotice
  };
})(window);
