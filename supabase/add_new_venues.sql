-- Add or refresh the three venues supplied by the site owner with their confirmed
-- Google Maps coordinates / Plus Codes.

insert into public.attractions (
  source_key, source_no, category_id, name, short_description, full_description,
  historical_info, address, latitude, longitude, coordinate_source, location_note,
  main_image, gallery_images, rating, facilities, is_featured
)
values
  (
    'tea-for-you-meiktila', '44.1',
    (select category_id from public.categories where source_key = 'category:restaurant-cafe'),
    'Tea For You',
    'Bubble Tea၊ Milk Tea နှင့် စားသောက်ဖွယ်ရာမျိုးစုံ ရရှိနိုင်ပါသည်။',
    'Bubble Tea၊ Milk Tea နှင့် စားသောက်ဖွယ်ရာမျိုးစုံ ရရှိနိုင်ပါသည်။ ဖုန်း 09978286969။',
    'မိတ္ထီလာစက်မှုဇုန်အနီးတွင် တည်ရှိသော Bubble Tea နှင့် စားသောက်ဖွယ်ရာများ ရရှိနိုင်သည့် ဆိုင်ဖြစ်ပါသည်။',
    'Tea For You၊ ရန်ကုန်-မန္တလေးလမ်း၊ သပြေဝ၊ မိတ္ထီလာမြို့',
    20.962907, 95.9601143, 'https://www.google.com/maps/search/?api=1&query=Tea%20For%20You%2C%20Meiktila', 'Coordinates match the Tea For You Google Maps listing.',
    'images/tea-for-you.jpg', ARRAY['images/tea-for-you.jpg']::text[], null,
    ARRAY['Bubble Tea', 'Takeaway']::text[], false
  ),
  (
    'pan-nu-yaung-restaurant', '44.2',
    (select category_id from public.categories where source_key = 'category:restaurant-cafe'),
    'ပန်းနုရောင် စားသောက်ဆိုင် (Pan Nu Yaung Restaurant)',
    'ဟင်းပွဲမျိုးစုံ၊ ကော်ဖီ၊ ရေခဲမုန့်နှင့် အအေးများ ရရှိနိုင်ပါသည်။',
    'ဟင်းပွဲမျိုးစုံ၊ ကော်ဖီ၊ ရေခဲမုန့်နှင့် အအေးမျိုးစုံ ရရှိနိုင်ပြီး မွေးနေ့ကိတ်များလည်း မှာယူနိုင်ပါသည်။ Delivery ဝန်ဆောင်မှုရှိပါသည်။ ဖုန်း 09-880 2000 81။',
    'မိတ္ထီလာမြို့၊ လင်းဇင်းရပ်ကွက်တွင် တည်ရှိသော စားသောက်ဆိုင်ဖြစ်ပါသည်။',
    'လင်းဇင်းရပ်ကွက်၊ မိတ္ထီလာမြို့',
    20.8765395, 95.8584497, 'https://www.google.com/maps/search/?api=1&query=Pan%20Nu%20Yaung%20Restaurant%2C%20Meiktila', 'Coordinates match the Google Maps listing for Pan Nu Yaung Restaurant.',
    'images/pan-nu-yaung.jpg', ARRAY['images/pan-nu-yaung.jpg']::text[], null,
    ARRAY['Delivery', 'မွေးနေ့ကိတ်မှာယူနိုင်']::text[], false
  ),
  (
    'mr-lin-cafe', '44.3',
    (select category_id from public.categories where source_key = 'category:restaurant-cafe'),
    'မစ္စတာလင်း ကဖေး (Mr. Lin Cafe)',
    'ကော်ဖီ၊ လက်ဖက်ရည်၊ ရှမ်းခေါက်ဆွဲ၊ ထမင်းကြော်နှင့် အစားအသောက်မျိုးစုံ ရရှိနိုင်ပါသည်။',
    'နေ့စဉ် မနက် ၆:၀၀ မှ ည ၁၁:၀၀ အထိ ဖွင့်သည်။ ကော်ဖီ၊ လက်ဖက်ရည်၊ သစ်သီးဖျော်ရည်၊ ရှမ်းခေါက်ဆွဲ၊ ထမင်းကြော်၊ ဘာဂါ၊ အဆာပြေနှင့် အချိုပွဲများ ရရှိနိုင်ပါသည်။ ဆိုင်ထိုင်စား၊ ပါဆယ်၊ ကားဖြင့်ဝယ်ယူခြင်းနှင့် Delivery ရရှိသည်။ ဖုန်း 09 42586 4442။',
    'မိတ္ထီလာမြို့ရှိ ကော်ဖီနှင့် အစားအသောက်များ ရရှိနိုင်သော ကဖေးနှင့် စားသောက်ဆိုင်ဖြစ်ပါသည်။',
    'မစ္စတာလင်း ကဖေး၊ မိတ္ထီလာမြို့',
    20.8775455, 95.8445589, 'https://www.google.com/maps/place/Mr+Lin+Cafe/@20.8775455,95.8445589,17z/data=!4m16!1m7!3m6!1s0x30c97b97a36d1059:0xe0d20a57bceeb86c!2z4YCZ4YCF4YC54YCF4YCQ4YCs4YCc4YCE4YC64YC4IOGAgOGAluGAseGAuA!8m2!3d20.8775455!4d95.8445589!16s%2Fg%2F11g6mgxwpv!4m7!1m0!1m5!1m1!1s0x30c97b97a36d1059:0xe0d20a57bceeb86c!2m2!1d95.8445355!2d20.8775328', 'Coordinates match the Google Maps listing for Mr. Lin Cafe.',
    'images/mr-lin-cafe.jpg', ARRAY['images/mr-lin-cafe.jpg']::text[],
    '3.7 / 5 (သုံးသပ်ချက် ၁၈၄ ခု)',
    ARRAY['နေ့စဉ် ၆:၀၀–၂၃:၀၀', 'ဆိုင်ထိုင်', 'ပါဆယ်', 'ကားဖြင့်ဝယ်ယူနိုင်', 'Delivery', 'ငွေသားဖြင့်သာ', 'လမ်းဘေးကားရပ်နားနိုင်']::text[], false
  )
on conflict (source_key) do update set
  source_no = excluded.source_no,
  category_id = excluded.category_id,
  name = excluded.name,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  historical_info = excluded.historical_info,
  address = excluded.address,
  latitude = excluded.latitude,
  longitude = excluded.longitude,
  coordinate_source = excluded.coordinate_source,
  location_note = excluded.location_note,
  main_image = excluded.main_image,
  gallery_images = excluded.gallery_images,
  rating = excluded.rating,
  facilities = excluded.facilities;

insert into public.nearby_places (
  source_key, name, place_type, description, address, phone,
  latitude, longitude, coordinate_source, image_url
)
values
  ('tea-for-you-meiktila', 'Tea For You', 'Cafe', 'Bubble Tea၊ Milk Tea နှင့် စားသောက်ဖွယ်ရာမျိုးစုံ ရရှိနိုင်ပါသည်။ ဖုန်း 09978286969။', 'Tea For You၊ ရန်ကုန်-မန္တလေးလမ်း၊ သပြေဝ၊ မိတ္ထီလာမြို့', '09978286969', 20.962907, 95.9601143, 'https://www.google.com/maps/search/?api=1&query=Tea%20For%20You%2C%20Meiktila', 'images/tea-for-you.jpg'),
  ('pan-nu-yaung-restaurant', 'ပန်းနုရောင် စားသောက်ဆိုင် (Pan Nu Yaung Restaurant)', 'Restaurant', 'ဟင်းပွဲမျိုးစုံ၊ ကော်ဖီ၊ ရေခဲမုန့်၊ အအေး၊ မွေးနေ့ကိတ်မှာယူနိုင်ပြီး Delivery ရှိသည်။', 'ပန်းနုရောင် စားသောက်ဆိုင်၊ လင်းဇင်းရပ်ကွက်၊ မိတ္ထီလာမြို့', '09-880 2000 81', 20.8765395, 95.8584497, 'https://www.google.com/maps/search/?api=1&query=Pan%20Nu%20Yaung%20Restaurant%2C%20Meiktila', 'images/pan-nu-yaung.jpg'),
  ('mr-lin-cafe', 'မစ္စတာလင်း ကဖေး (Mr. Lin Cafe)', 'Cafe', 'နေ့စဉ် ၆:၀၀–၂၃:၀၀၊ ကော်ဖီနှင့် အစားအသောက်မျိုးစုံ။ ဖုန်း 09 42586 4442။', 'မစ္စတာလင်း ကဖေး၊ မိတ္ထီလာမြို့', '09 42586 4442', 20.8775455, 95.8445589, 'https://www.google.com/maps/place/Mr+Lin+Cafe/@20.8775455,95.8445589,17z/data=!4m16!1m7!3m6!1s0x30c97b97a36d1059:0xe0d20a57bceeb86c!2z4YCZ4YCF4YC54YCF4YCQ4YCs4YCc4YCE4YC64YC4IOGAgOGAluGAseGAuA!8m2!3d20.8775455!4d95.8445589!16s%2Fg%2F11g6mgxwpv!4m7!1m0!1m5!1m1!1s0x30c97b97a36d1059:0xe0d20a57bceeb86c!2m2!1d95.8445355!2d20.8775328', 'images/mr-lin-cafe.jpg')
on conflict (source_key) do update set
  name = excluded.name,
  place_type = excluded.place_type,
  description = excluded.description,
  address = excluded.address,
  phone = excluded.phone,
  latitude = excluded.latitude,
  longitude = excluded.longitude,
  coordinate_source = excluded.coordinate_source,
  image_url = excluded.image_url;

-- Correct the previously misplaced Meiktila University map pin using its
-- Google Maps Plus Code, VRCQ+952 (full code 7MGQVRCQ+952).
update public.attractions
set address = 'VRCQ+952 (7MGQVRCQ+952), မိတ္ထီလာတက္ကသိုလ်၊ မိတ္ထီလာမြို့',
    latitude = 20.8708875,
    longitude = 95.8378906,
    coordinate_source = 'https://www.google.com/maps/?cid=10240155058885506877',
    location_note = 'Google Maps listing Plus Code VRCQ+952; coordinates decoded from its full code.'
where source_key = 'meiktila-university';

-- Correct the pins to the matching place records and mapped campus areas.
update public.attractions
set address = 'VVH2+7W8၊ နန်းတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာမြို့',
    latitude = 20.8781637,
    longitude = 95.8523408,
    coordinate_source = 'https://www.google.com/maps/place/%E1%80%94%E1%80%82%E1%80%AB%E1%80%B8%E1%80%9B%E1%80%AF%E1%80%B6%E1%80%98%E1%80%AF%E1%80%9B%E1%80%AC%E1%80%B8/@20.8781637,95.8523408,17z/data=!4m7!3m6!1s0x30c97b608c8e1fc7:0x529847433425ddb6!8m2!3d20.8781637!4d95.8523408',
    location_note = 'Coordinates match the Google Maps listing for Nagarayon Pagoda.'
where source_key = 'nagarayon-mahabodhi-pagoda';

update public.attractions
set address = 'VVJ4+7J8၊ မိတ္ထီလာမြို့',
    latitude = 20.8806605,
    longitude = 95.8565776,
    coordinate_source = 'https://www.google.com/maps/place/%E1%80%93%E1%80%99%E1%80%B9%E1%80%99%E1%80%9E%E1%80%AF%E1%80%81%E1%80%9B%E1%80%BD%E1%80%BE%E1%80%B1%E1%80%85%E1%80%8A%E1%80%BA%E1%80%B8%E1%80%81%E1%80%AF%E1%80%B6%E1%80%85%E1%80%B1%E1%80%90%E1%80%AE%E1%80%90%E1%80%B1%E1%80%AC%E1%80%BA/@20.8806605,95.8565776,17z/data=!4m7!3m6!1s0x30c97b7601b849e9:0x7bf6ddcf95e5bffb!8m2!3d20.8806605!4d95.8565776!16s%2Fg%2F11c5h42w33',
    location_note = 'Coordinates match the Google Maps listing for Dhamma Thukha Shwezigon Pagoda.'
where source_key = 'dhamma-thukha-shwezigon-pagoda';

update public.attractions
set address = 'VVM2+59G၊ မိတ္ထီလာမြို့',
    latitude = 20.8829482,
    longitude = 95.8509456,
    coordinate_source = 'https://www.google.com/maps/place/Shwe+Saw+Luu+Pagoda/@20.8829482,95.8509456,17z/data=!4m7!3m6!1s0x30c97ba8edb9e5fb:0x2ee75f0de97ee096!8m2!3d20.8829482!4d95.8509456',
    location_note = 'Coordinates match the Google Maps listing for Shwe Saw Luu Pagoda.'
where source_key = 'shwe-saw-lu-pagoda';

update public.attractions
set address = 'ဖောင်တော်ဦးဘုရား၊ NH26၊ မိတ္ထီလာမြို့',
    latitude = 20.8776443,
    longitude = 95.8567059,
    coordinate_source = 'https://www.openstreetmap.org/node/4457474890',
    location_note = 'Coordinates match the OpenStreetMap place-of-worship node named Phaung Daw Oo Pagoda.'
where source_key = 'phaung-daw-oo-pagoda';

update public.attractions
set short_description = 'ကျယ်ဝန်းစိမ်းလန်းသော ကျောင်းဝင်းရှိ ဝိဇ္ဇာနှင့် သိပ္ပံပညာရပ်ဆိုင်ရာ တက္ကသိုလ်ကြီး ဖြစ်ပါသည်။'
where source_key = 'meiktila-university';



update public.attractions as attraction
set
  latitude = correction.latitude,
  longitude = correction.longitude,
  address = correction.address,
  coordinate_source = correction.coordinate_source,
  location_note = correction.location_note,
  main_image = coalesce(correction.main_image, attraction.main_image),
  gallery_images = coalesce(correction.gallery_images, attraction.gallery_images),
  short_description = coalesce(correction.short_description, attraction.short_description),
  full_description = coalesce(correction.full_description, attraction.full_description)
from (values
  (
    'nagarayon-mahabodhi-pagoda', 20.8781637::double precision, 95.8523408::double precision,
    'VVH2+7W8၊ နန်းတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာမြို့',
    'https://www.google.com/maps/place/Nagarayon+Pagoda/@20.8781637,95.8523408,17z/data=!4m7!3m6!1s0x30c97b608c8e1fc7:0x529847433425ddb6!8m2!3d20.8781637!4d95.8523408!16s%2Fg%2F11gr2fc26y',
    'Coordinates match the Google Maps listing for Nagarayon Pagoda.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'shwe-saw-lu-pagoda', 20.8829482, 95.8509456,
    'VVM2+59G၊ မိတ္ထီလာမြို့',
    'https://www.google.com/maps/place/Shwe+Saw+Luu+Pagoda/@20.8829482,95.8509456,17z/data=!4m7!3m6!1s0x30c97ba8edb9e5fb:0x2ee75f0de97ee096!8m2!3d20.8829482!4d95.8509456!16s%2Fg%2F11fmzsdgmf',
    'Coordinates match the Google Maps listing for Shwe Saw Luu Pagoda.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'antaku-lake-pagoda', 20.8766511, 95.8548747,
    'အန္တကူရေလည်စေတီ၊ မိတ္ထီလာကန်',
    'https://www.google.com/maps/place/%E1%80%A1%E1%80%94%E1%80%B9%E1%80%90%E1%80%80%E1%80%B0%E1%80%9B%E1%80%B1%E1%80%9C%E1%80%8A%E1%80%BA%E1%80%85%E1%80%B1%E1%80%90%E1%80%AE/@20.8766511,95.8548747,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97b9fb9a5960d:0x9510f4a34228e5f8!8m2!3d20.8766511!4d95.8548747!16s%2Fg%2F11d_tt3v1g',
    'Coordinates match the Google Maps listing for Antaku Lake Pagoda.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'htila-bagan-ancient-pagodas', 20.8081894, 95.7411822,
    'ထီလာပုဂံ၊ မုန်တိုင်ရွာ၊ မိတ္ထီလာမြို့နယ်',
    'https://www.google.com/maps/place/%E1%80%91%E1%80%AE%E1%80%9C%E1%80%AC%E1%80%95%E1%80%AF%E1%80%82%E1%80%B6,+%E1%80%99%E1%80%AF%E1%80%94%E1%80%BA%E1%80%90%E1%80%AD%E1%80%AF%E1%80%84%E1%80%BA%E1%80%9B%E1%80%BD%E1%80%AC/data=!4m7!3m6!1s0x30c9792585c8e9e7:0x3227a9700f817938!8m2!3d20.8081894!4d95.7411822!16s%2Fg%2F11rwmm0czs!19sChIJ5-nIhSV5yTAROHmBD3CpJzI',
    'Coordinates match the Google Maps listing for Htila Bagan in Mondaing village.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'meiktila-lake', 20.9039228, 95.8414149,
    'မိတ္ထီလာမြို့၊ တောင်ကန်နှင့် မြောက်ကန်',
    'https://www.openstreetmap.org/way/224659683',
    'Coordinates point to the mapped Meiktila Lake area in OpenStreetMap.',
    'images/meiktila-lake-panorama.png', ARRAY['images/meiktila-lake-panorama.png', 'images/night-festival.jpg']::text[],
    null::text, null::text
  ),
  (
    'meiktila-lake-bridge', 20.8777542, 95.853775,
    'VVH3+4G2၊ တောင်ကန်နှင့် မြောက်ကန်ဆက်သွယ်ရာ ကန်တံတား',
    'https://www.google.com/maps/place/Meiktila+Lake+Bridge/@20.8777542,95.853775,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97bea78f8ee01:0xeacffad96e4f9ea0!8m2!3d20.8777542!4d95.853775!16s%2Fg%2F11f9wbk_h2',
    'Coordinates match the Google Maps listing for Meiktila Lake Bridge.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'bogyoke-aung-san-park', 20.8776357, 95.8520755,
    'VVH2+3R4၊ မိတ္ထီလာမြို့',
    'https://www.google.com/maps/place/Bogyoke+Aung+San+Park/@20.8776357,95.8520755,17z/data=!4m7!3m6!1s0x30c97b9ed884b52f:0xbf974297aed0bc52!8m2!3d20.8776357!4d95.8520755!16s%2Fg%2F11g7_hc12y',
    'Coordinates match the Google Maps listing for Bogyoke Aung San Park in Meiktila.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'maeu-meiktila', 20.8930219, 95.8983246,
    'NH12၊ သပြေဝ၊ မိတ္ထီလာ',
    'https://www.openstreetmap.org/way/264405846',
    'Pin uses the center of the mapped Myanmar Aerospace Engineering University grounds.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'tu-meiktila', 20.9131959, 95.8592658,
    'နည်းပညာတက္ကသိုလ် မိတ္ထီလာ၊ မိတ္ထီလာမြို့',
    'https://www.google.com/maps/place/%E1%80%94%E1%80%8A%E1%80%BA%E1%80%B8%E1%80%95%E1%80%8A%E1%80%AC%E1%80%90%E1%80%80%E1%80%B9%E1%80%80%E1%80%9E%E1%80%AD%E1%80%AF%E1%80%9C%E1%80%BA+(%E1%80%99%E1%80%AD%E1%80%90%E1%80%B9%E1%80%91%E1%80%AE%E1%80%9C%E1%80%AC)/@20.9131959,95.8592658,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97c8900585611:0x76e1c106b1d6f358!8m2!3d20.9131959!4d95.8592658!16s%2Fm%2F0hr1xd4',
    'Coordinates match the Google Maps listing for Technological University (Meikhtila).',
    null::text, null::text[], null::text, null::text
  ),
  (
    'cu-meiktila', 20.8723890, 95.9224829,
    'ကွန်ပျူတာတက္ကသိုလ် မိတ္ထီလာ၊ NH27',
    'https://www.openstreetmap.org/way/617151894',
    'Pin uses the center of the mapped Meiktila Computer University grounds.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'mue-meiktila', 20.9571535, 95.9603416,
    'Meikhtila University of Economics၊ NH12၊ သပြေဝ',
    'https://www.openstreetmap.org/node/4387020911',
    'Coordinates match the OpenStreetMap node named Meikhtila University of Economics.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'meiktila-clock-tower', 20.8838147, 95.8598948,
    'NH12၊ မိတ္ထီလာမြို့',
    'https://www.openstreetmap.org/node/2700835828',
    'Coordinates match the OpenStreetMap node named Clock Tower.',
    null::text, null::text[], null::text, null::text
  ),
  (
    'taw-win-nan-restaurant', 20.8856992, 95.8657584,
    'VVP8+78C၊ မိတ္ထီလာ',
    'https://www.google.com/maps/search/?api=1&query=Taw%20Win%20Nan%20Meiktila',
    'Coordinates match the Google Maps listing for Taw Win Nan Hall in Meiktila.',
    null::text, null::text[], null::text, null::text
  )
) as correction(source_key, latitude, longitude, address, coordinate_source, location_note, main_image, gallery_images, short_description, full_description)
where attraction.source_key = correction.source_key;

update public.attractions as attraction
set
  latitude = correction.latitude,
  longitude = correction.longitude,
  address = correction.address,
  coordinate_source = correction.coordinate_source,
  location_note = correction.location_note
from (values
  ('shwe-myin-tin-pagoda', 20.8720645, 95.8681799, 'ရွှေမြင်တင်စေတီတော်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Shwe+Myin+Tin+Pagoda+Meiktila', 'Coordinates match the Shwe Myin Tin Pagoda listing.'),
  ('phaung-daw-oo-pagoda', 20.8776443, 95.8567059, 'ဖောင်တော်ဦးဘုရား၊ NH26၊ မိတ္ထီလာမြို့', 'https://www.openstreetmap.org/node/4457474890', 'Coordinates match the OpenStreetMap place-of-worship node named Phaung Daw Oo Pagoda.'),
  ('nagarayon-mahabodhi-pagoda', 20.8781637, 95.8523408, 'နဂါးရုံ မဟာဗောဓိစေတီတော်၊ နန်းတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Nagarayon+Pagoda/@20.8781637,95.8523408,17z/data=!4m7!3m6!1s0x30c97b608c8e1fc7:0x529847433425ddb6!8m2!3d20.8781637!4d95.8523408', 'Coordinates match the Google Maps listing for Nagarayon Pagoda.'),
  ('antaku-lake-pagoda', 20.8766511, 95.8548747, 'အန္တကူရေလည်စေတီ၊ မိတ္ထီလာကန်', 'https://www.google.com/maps/place/Antaku+Lake+Pagoda/@20.8766511,95.8548747,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97b9fb9a5960d:0x9510f4a34228e5f8!8m2!3d20.8766511!4d95.8548747', 'Coordinates match the Google Maps listing for Antaku Lake Pagoda.'),
  ('dhamma-thukha-shwezigon-pagoda', 20.8806605, 95.8565776, 'ဓမ္မသုခ ရွှေစည်းခုံစေတီတော်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Dhamma+Thukha+Shwezigon+Pagoda/@20.8806605,95.8565776,17z/data=!4m7!3m6!1s0x30c97b7601b849e9:0x7bf6ddcf95e5bffb!8m2!3d20.8806605!4d95.8565776', 'Coordinates match the Google Maps listing for Dhamma Thukha Shwezigon Pagoda.'),
  ('shwe-saw-lu-pagoda', 20.8829482, 95.8509456, 'ရွှေစောလူးစေတီတော်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Shwe+Saw+Luu+Pagoda/@20.8829482,95.8509456,17z/data=!4m7!3m6!1s0x30c97ba8edb9e5fb:0x2ee75f0de97ee096!8m2!3d20.8829482!4d95.8509456', 'Coordinates match the Google Maps listing for Shwe Saw Luu Pagoda.'),
  ('htila-bagan-ancient-pagodas', 20.8081894, 95.7411822, 'ထီလာပုဂံ၊ မုန်တိုင်ရွာ၊ မိတ္ထီလာမြို့နယ်', 'https://www.google.com/maps/place/Htila+Bagan,+Mondaing+Village/@20.8081894,95.7411822,17z/data=!4m7!3m6!1s0x30c9792585c8e9e7:0x3227a9700f817938!8m2!3d20.8081894!4d95.7411822', 'Coordinates match the Google Maps listing for Htila Bagan in Mondaing village.'),
  ('meiktila-lake', 20.8894225, 95.8538481, 'မိတ္ထီလာကန်၊ တောင်ကန်နှင့် မြောက်ကန်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Meiktila+Lake%2C+Myanmar', 'Coordinates match the Google Maps listing for Meiktila Lake.'),
  ('meiktila-lake-bridge', 20.8777542, 95.853775, 'မိတ္ထီလာ ကန်တံတား၊ တောင်ကန်နှင့် မြောက်ကန်ဆက်သွယ်ရာ', 'https://www.google.com/maps/place/Meiktila+Lake+Bridge/@20.8777542,95.853775,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97bea78f8ee01:0xeacffad96e4f9ea0!8m2!3d20.8777542!4d95.853775', 'Coordinates match the Google Maps listing for Meiktila Lake Bridge.'),
  ('bogyoke-aung-san-park', 20.8776357, 95.8520755, 'ဗိုလ်ချုပ်အောင်ဆန်းပန်းခြံ၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Bogyoke+Aung+San+Park/@20.8776357,95.8520755,17z/data=!4m7!3m6!1s0x30c97b9ed884b52f:0xbf974297aed0bc52!8m2!3d20.8776357!4d95.8520755', 'Coordinates match the Google Maps listing for Bogyoke Aung San Park in Meiktila.'),
  ('meiktila-university', 20.8708875, 95.8378906, 'မိတ္ထီလာတက္ကသိုလ်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/?cid=10240155058885506877', 'Coordinates match the Google Maps listing for Meiktila University.'),
  ('maeu-meiktila', 20.894721, 95.8969948, 'မြန်မာနိုင်ငံလေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Myanmar+Aerospace+Engineering+University%2C+Meiktila', 'Coordinates match the Google Maps listing for Myanmar Aerospace Engineering University.'),
  ('tu-meiktila', 20.9131959, 95.8592658, 'နည်းပညာတက္ကသိုလ် မိတ္ထီလာ၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Technological+University+Meikhtila/@20.9131959,95.8592658,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97c8900585611:0x76e1c106b1d6f358!8m2!3d20.9131959!4d95.8592658', 'Coordinates match the Google Maps listing for Technological University (Meikhtila).'),
  ('cu-meiktila', 20.8720507, 95.9230652, 'ကွန်ပျူတာတက္ကသိုလ် မိတ္ထီလာ၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Computer+University+Meiktila%2C+Myanmar', 'Coordinates match the Google Maps listing for Computer University Meiktila.'),
  ('mue-meiktila', 20.9560034, 95.9597028, 'မိတ္ထီလာစီးပွားရေးတက္ကသိုလ်၊ သပြေဝ၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Meikhtila+University+of+Economics%2C+Myanmar', 'Coordinates match the Google Maps listing for Meikhtila University of Economics.'),
  ('meiktila-clock-tower', 20.8838158, 95.8599186, 'မိတ္ထီလာနာရီစင်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Clock+Tower,+%E1%80%99%E1%80%AD%E1%80%90%E1%80%B9%E1%80%91%E1%80%AE%E1%80%9C%E1%80%AC%E1%80%99%E1%80%BC%E1%80%AD%E1%80%AF%E1%80%B7/@20.8838158,95.8599186,17z/data=!3m1!4b1!4m6!3m5!1s0x30c97b771b039e35:0x3de0ca655a892bec!8m2!3d20.8838158!4d95.8599186!16s%2Fg%2F12hq67m5j', 'Coordinates match the Google Maps listing for Clock Tower in Meiktila.'),
  ('taw-win-nan-restaurant', 20.8856992, 95.8657584, 'တော်ဝင်နန်း ခန်းမနှင့် စားသောက်ဆိုင်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Taw+Win+Nan+Meiktila', 'Coordinates match the Google Maps listing for Taw Win Nan Hall in Meiktila.'),
  ('wun-zin-bar-restaurant', 20.874946, 95.8497825, 'ဝန်ဇင်း စားသောက်ဆိုင်၊ မိတ္ထီလာကန်အနီး၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Wun+Zin+Restaurant/@20.874946,95.8497825,17z/data=!4m7!3m6!1s0x30c97b989f0e22bf:0x1698372f2cfbaf77!8m2!3d20.874946!4d95.8497825', 'Coordinates match the Google Maps listing for Wun Zin Restaurant.'),
  ('champion-restaurant', 20.8763759, 95.8593296, 'ချန်ပီယံ ကဖေး၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Champion+Cafe/@20.8763759,95.8593296,17z/data=!4m7!3m6!1s0x30c97b7454ae9acf:0xbc16059a11a3e532!8m2!3d20.8763759!4d95.8593296', 'Coordinates match the Google Maps listing for Champion Cafe.'),
  ('floral-breeze-wunzin-hotel', 20.8753777, 95.8502214, 'The Floral Breeze Wunzin Hotel၊ မိတ္ထီလာကန်ဘေး', 'https://www.google.com/maps/search/?api=1&query=The+Floral+Breeze+Wunzin+Hotel%2C+Meiktila', 'Coordinates match the Google Maps listing for The Floral Breeze Wunzin Hotel.'),
  ('a1-motel', 20.8771677, 95.8571811, 'A1 Motel၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/A1/@20.8771677,95.8571811,17z/data=!4m7!3m6!1s0x30c97b758253fd79:0xfca3c9c96e174334!8m2!3d20.8771677!4d95.8571811', 'Coordinates match the Google Maps listing for A1 Motel.'),
  ('tea-for-you-meiktila', 20.962907, 95.9601143, 'Tea For You၊ ရန်ကုန်-မန္တလေးလမ်း၊ သပြေဝ၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Tea+For+You%2C+Meiktila', 'Coordinates match the Tea For You Google Maps listing.'),
  ('pan-nu-yaung-restaurant', 20.8765395, 95.8584497, 'ပန်းနုရောင် စားသောက်ဆိုင်၊ လင်းဇင်းရပ်ကွက်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Pan+Nu+Yaung+Restaurant%2C+Meiktila', 'Coordinates match the Google Maps listing for Pan Nu Yaung Restaurant.'),
  ('mr-lin-cafe', 20.8775455, 95.8445589, 'မစ္စတာလင်း ကဖေး၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Mr+Lin+Cafe/@20.8775455,95.8445589,17z/data=!4m16!1m7!3m6!1s0x30c97b97a36d1059:0xe0d20a57bceeb86c!2m2!3d20.8775455!4d95.8445589', 'Coordinates match the Google Maps listing for Mr. Lin Cafe.')
) as correction(source_key, latitude, longitude, address, coordinate_source, location_note)
where attraction.source_key = correction.source_key;

update public.nearby_places as place
set
  latitude = correction.latitude,
  longitude = correction.longitude,
  address = correction.address,
  coordinate_source = correction.coordinate_source
from (values
  ('taw-win-nan-restaurant', 20.8856992, 95.8657584, 'တော်ဝင်နန်း ခန်းမနှင့် စားသောက်ဆိုင်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Taw+Win+Nan+Meiktila'),
  ('wun-zin-bar-restaurant', 20.874946, 95.8497825, 'ဝန်ဇင်း စားသောက်ဆိုင်၊ မိတ္ထီလာကန်အနီး၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Wun+Zin+Restaurant/@20.874946,95.8497825,17z/data=!4m7!3m6!1s0x30c97b989f0e22bf:0x1698372f2cfbaf77!8m2!3d20.874946!4d95.8497825'),
  ('champion-restaurant', 20.8763759, 95.8593296, 'ချန်ပီယံ ကဖေး၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Champion+Cafe/@20.8763759,95.8593296,17z/data=!4m7!3m6!1s0x30c97b7454ae9acf:0xbc16059a11a3e532!8m2!3d20.8763759!4d95.8593296'),
  ('floral-breeze-wunzin-hotel', 20.8753777, 95.8502214, 'The Floral Breeze Wunzin Hotel၊ မိတ္ထီလာကန်ဘေး', 'https://www.google.com/maps/search/?api=1&query=The+Floral+Breeze+Wunzin+Hotel%2C+Meiktila'),
  ('a1-motel', 20.8771677, 95.8571811, 'A1 Motel၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/A1/@20.8771677,95.8571811,17z/data=!4m7!3m6!1s0x30c97b758253fd79:0xfca3c9c96e174334!8m2!3d20.8771677!4d95.8571811'),
  ('tea-for-you-meiktila', 20.962907, 95.9601143, 'Tea For You၊ ရန်ကုန်-မန္တလေးလမ်း၊ သပြေဝ၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Tea+For+You%2C+Meiktila'),
  ('pan-nu-yaung-restaurant', 20.8765395, 95.8584497, 'ပန်းနုရောင် စားသောက်ဆိုင်၊ လင်းဇင်းရပ်ကွက်၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/search/?api=1&query=Pan+Nu+Yaung+Restaurant%2C+Meiktila'),
  ('mr-lin-cafe', 20.8775455, 95.8445589, 'မစ္စတာလင်း ကဖေး၊ မိတ္ထီလာမြို့', 'https://www.google.com/maps/place/Mr+Lin+Cafe/@20.8775455,95.8445589,17z/data=!4m16!1m7!3m6!1s0x30c97b97a36d1059:0xe0d20a57bceeb86c!2m2!3d20.8775455!4d95.8445589')
) as correction(source_key, latitude, longitude, address, coordinate_source)
where place.source_key = correction.source_key;

update public.nearby_places
set
  description = 'Bubble Tea၊ Milk Tea နှင့် စားသောက်ဖွယ်ရာမျိုးစုံ ရရှိနိုင်ပါသည်။ ဖုန်း 09978286969။'
where source_key = 'tea-for-you-meiktila';

delete from public.attractions where source_key = 'maeu-canteen';
delete from public.nearby_places where source_key = 'maeu-canteen';
