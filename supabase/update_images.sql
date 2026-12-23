-- Run once in Supabase -> SQL Editor: points places at the new, sharper photos.
do $$
declare p text[];
begin
  foreach p slice 1 in array array[
    array['images/tu-meiktila-campus-docx.png','images/tu-meiktila-campus.jpg'],
    array['images/cu-meiktila-campus-docx.png','images/cu-meiktila-campus.jpg'],
    array['images/taw-win-nan-docx.png','images/taw-win-nan.jpg'],
    array['images/a1-motel-docx.png','images/a1-motel.jpg'],
    array['images/champion-restaurant-docx.png','images/champion-restaurant.jpg'],
    array['images/maeu-campus-docx.png','images/maeu-campus.jpg'],
    array['images/htila-bagan-temples.png','images/htila-bagan-temples.jpg'],
    array['images/floral-breeze-hotel-docx.png','images/floral-breeze-hotel.jpg']
  ]
  loop
    update public.attractions set main_image = replace(main_image, p[1], p[2]),
      gallery_images = array(select replace(g, p[1], p[2]) from unnest(gallery_images) g)
      where main_image = p[1] or p[1] = any(gallery_images);
    update public.photos set image_url = replace(image_url, p[1], p[2]) where image_url = p[1];
    update public.nearby_places set image_url = replace(image_url, p[1], p[2]) where image_url = p[1];
  end loop;
end $$;


-- Re-link these place records to the matching local image assets.
update public.attractions set main_image = 'images/htila-bagan-temples.jpg', gallery_images = array['images/htila-bagan-temples.jpg']::text[] where source_key = 'htila-bagan-ancient-pagodas';
update public.attractions set main_image = 'images/maeu-campus.jpg', gallery_images = array['images/maeu-campus.jpg']::text[] where source_key = 'maeu-meiktila';
update public.attractions set main_image = 'images/champion-restaurant.jpg', gallery_images = array['images/champion-restaurant.jpg']::text[] where source_key = 'champion-restaurant';
update public.attractions set main_image = 'images/floral-breeze-hotel.jpg', gallery_images = array['images/floral-breeze-hotel.jpg']::text[] where source_key = 'floral-breeze-wunzin-hotel';
update public.nearby_places set image_url = 'images/champion-restaurant.jpg' where source_key = 'champion-restaurant';
update public.nearby_places set image_url = 'images/floral-breeze-hotel.jpg' where source_key = 'floral-breeze-wunzin-hotel';

-- Correct the Shwe Myin Tin Pagoda pin: east of Meiktila Lake on Min Wun Hill.
update public.attractions set latitude = 20.8720645, longitude = 95.8681799, address = 'VVC9+R7F၊ မိတ္ထီလာကန်အရှေ့ဘက် မင်းဝံတောင်ကုန်းပေါ်', location_note = 'Pin updated from the Meiktila-specific place reference; confirm the exact entrance locally.' where source_key = 'shwe-myin-tin-pagoda';
