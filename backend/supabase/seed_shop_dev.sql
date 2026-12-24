-- DEVELOPMENT ONLY. Sample catalogue, sample prices (in paise) and sample stock so the store can be tested.
-- Replace prices, stock and descriptions in the admin before going live.
insert into public.site_settings (key, value) values ('shipping', '{"flat_paise":9900,"free_over_paise":299900}')
on conflict (key) do update set value = excluded.value;

do $$
declare r record; pid uuid; c text; s text; m text;
begin
  for r in select * from (values
    ('tee-black','Essential Black T-Shirt','apparel',149900,'Premium heavyweight fabric with a small embroidered gold Pixel Crown logo on the chest.',array['Black'],'size',1),
    ('tee-white','Essential White T-Shirt','apparel',149900,'Premium heavyweight fabric with a small black Pixel Crown logo.',array['White'],'size',2),
    ('tee-oversized','Oversized T-Shirt','apparel',179900,'A relaxed oversized fit with subtle Pixel Crown branding.',array['Black','White'],'size',3),
    ('hoodie','Premium Hoodie','apparel',349900,'A premium hoodie with understated Pixel Crown branding.',array['Black'],'size',4),
    ('zip-jacket','Zip-up Jacket','apparel',399900,'A zip-up jacket with understated Pixel Crown branding.',array['Black'],'size',5),
    ('cap','Pixel Crown Cap','accessories',89900,'A cap with the Pixel Crown logo.',array['Black'],'none',6),
    ('tote-bag','Tote Bag','accessories',79900,'A tote bag with the Pixel Crown logo.',array['Black'],'none',7),
    ('phone-case','Phone Case','accessories',69900,'A phone case with the Pixel Crown logo. Choose your model.',array['Black'],'model',8),
    ('stickers','Stickers','accessories',19900,'A Pixel Crown sticker set.',array['Black'],'none',9),
    ('pins','Collectible Pins','accessories',34900,'Collectible Pixel Crown pins.',array['Gold'],'none',10),
    ('coffee-mug','Coffee Mug','studio_essentials',49900,'A Pixel Crown coffee mug.',array['Black'],'none',11),
    ('notebook','Notebook','studio_essentials',59900,'A Pixel Crown notebook.',array['Black'],'none',12),
    ('gaming-desk-mat','Gaming Desk Mat','studio_essentials',179900,'A Pixel Crown gaming desk mat.',array['Black'],'none',13),
    ('mousepad','Mousepad','studio_essentials',79900,'A Pixel Crown mousepad.',array['Black'],'none',14)
  ) as t(slug,name,category,price,descr,colors,kind,sort) loop
    insert into public.products (slug,name,category,price_paise,description,is_published,sort_order)
      values (r.slug,r.name,r.category,r.price,r.descr,true,r.sort) returning id into pid;
    foreach c in array r.colors loop
      if r.kind = 'size' then
        foreach s in array array['XS','S','M','L','XL','XXL'] loop
          insert into public.product_variants (product_id,sku,color,size,stock) values (pid, upper(r.slug)||'-'||upper(c)||'-'||s, c, s, 10);
        end loop;
      elsif r.kind = 'model' then
        foreach m in array array['iPhone 13','iPhone 14','iPhone 15','iPhone 16'] loop
          insert into public.product_variants (product_id,sku,color,model,stock) values (pid, upper(r.slug)||'-'||upper(c)||'-'||replace(upper(m),' ','')  , c, m, 10);
        end loop;
      else
        insert into public.product_variants (product_id,sku,color,stock) values (pid, upper(r.slug)||'-'||upper(c), c, 10);
      end if;
    end loop;
  end loop;
end $$;
