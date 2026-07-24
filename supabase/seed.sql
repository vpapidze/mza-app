-- Seed menu (run after schema.sql). Safe to re-run only on empty menu tables.

do $$
declare
  s1 uuid; s2 uuid; s3 uuid; s4 uuid; s5 uuid; s6 uuid;
begin
  if exists (select 1 from public.menu_sections limit 1) then
    raise notice 'menu_sections already has data — skip seed';
    return;
  end if;

  insert into public.menu_sections (kicker, title, sort_order) values ('01', 'საუზმე', 1) returning id into s1;
  insert into public.menu_sections (kicker, title, sort_order) values ('02', 'ცივი წამოსაწყისი', 2) returning id into s2;
  insert into public.menu_sections (kicker, title, sort_order) values ('03', 'მთავარი', 3) returning id into s3;
  insert into public.menu_sections (kicker, title, sort_order) values ('04', 'ტკბილეული', 4) returning id into s4;
  insert into public.menu_sections (kicker, title, sort_order) values ('05', 'ყავა', 5) returning id into s5;
  insert into public.menu_sections (kicker, title, sort_order) values ('06', 'ღვინო · ბოთლი', 6) returning id into s6;

  insert into public.menu_items (section_id, name, description, price, tag, image_url, sort_order) values
    (s1, 'აჭარული ხაჭაპური', 'სულგუნი, იმერული ყველი, კვერცხი, კარაქი', '22 ₾', 'სახლის', '/breakfast.jpg', 1),
    (s1, 'ჩვილი აივანი', 'მოხრაკული კვერცხი, ავოკადო, ცხელი ტოსტი, ტარხუნა', '18 ₾', null, null, 2),
    (s1, 'მაწონი ხილით', 'ფერმის მაწონი, სეზონური ხილი, კახური თაფალი, კაკალი', '14 ₾', null, null, 3),
    (s1, 'ომლეტი მწვანილით', 'სამი კვერცხი, კინძი, ტარხუნა, ცხელი პური', '16 ₾', null, null, 4),
    (s2, 'ფხალი სამეული', 'ისპანახის, ჭარხლის და მწვანე ლობიოს ფხალები', '24 ₾', 'ვეგანური', '/pkhali.jpg', 1),
    (s2, 'ბადრიჯანი ნიგვზით', 'ტრადიციული რულონი, ბროწეული', '19 ₾', null, null, 2),
    (s2, 'ლობიო თონის პურით', 'ცხელი წითელი ლობიო, მჭადი, მწნილი', '17 ₾', null, null, 3),
    (s3, 'ხინკალი კახური', 'ხბოს და ღორის, ხელით მოზელილი — 5 ცალი', '18 ₾', 'ხელწერა', '/khinkali.jpg', 1),
    (s3, 'ჩაქაფული კრავის', 'ტყემალი, თეთრი ღვინო, ტარხუნა, კინძი', '42 ₾', null, null, 2),
    (s3, 'მწვადი ცოცხალ ცეცხლზე', 'ხბოს კისერი, ხახვი, ბროწეული', '38 ₾', null, '/mtsvadi.jpg', 3),
    (s3, 'ქათმის ჩახოხბილი', 'ხახვი, პომიდორი, ტარხუნა, კინძი', '32 ₾', null, null, 4),
    (s3, 'პელამუშის ტროუტი', 'მთის კალმახი, კარაქი, ლიმონი, ისპანახი', '44 ₾', null, '/dish.jpg', 5),
    (s4, 'ავტორისეული კრუასანი', '72-საათიანი ცომი, კახური თაფლის გლაზური', '9 ₾', null, '/pastry.jpg', 1),
    (s4, 'პელამუში', 'ყურძნის მუსტი, ნიგოზი — ტრადიციული', '12 ₾', null, null, 2),
    (s4, 'შოკოლადის ტორტი', '70% შოკოლადი, მარილიანი კარამელი', '16 ₾', null, null, 3),
    (s4, 'ჩურჩხელა', 'კახური, კაკალით — 2 ცალი', '10 ₾', null, '/churchkhela.jpg', 4),
    (s5, 'ესპრესო', 'ერთი წარმოშობის მარცვალი, კვირაში იცვლება', '6 ₾', null, '/coffee.jpg', 1),
    (s5, 'კაპუჩინო', 'ორმაგი ესპრესო, ორთქლიანი რძე', '8 ₾', null, null, 2),
    (s5, 'ფლეთ ვაითი', 'მიკრო-ქაფი, გამძაფრებული გემო', '9 ₾', null, null, 3),
    (s5, 'V60', 'ხელით ჩამოსხმული, 300 მლ', '14 ₾', 'სპეც.', null, 4),
    (s5, 'ცივი წარმონაქმნი', '18-საათიანი, ყინულით', '12 ₾', null, null, 5),
    (s6, 'საფერავი, კახეთი', 'ქვევრი, 2022', '85 ₾', null, null, 1),
    (s6, 'რქაწითელი, ქართლი', 'თეთრი, ქარვისფერი', '72 ₾', null, null, 2),
    (s6, 'ჩინური, გურჯაანი', 'მშრალი წითელი', '95 ₾', null, null, 3),
    (s6, 'მწვანე, ალაზნის ველი', 'მსუბუქი თეთრი', '65 ₾', null, null, 4);
end $$;
