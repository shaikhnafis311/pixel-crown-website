-- Starter content (all editable from the admin dashboard)
insert into public.services (title, sort_order) values
  ('Game Development',1),('Software Development',2),('AI & Intelligent Applications',3),
  ('Digital Product Development',4),('Creative Technology',5);

insert into public.site_content (key, value) values
  ('home.headline', '"CREATING DIGITAL EXPERIENCES. BUILDING FUTURE LEGACIES."'),
  ('about.vision', '"To create meaningful digital experiences through technology, creativity and innovation, building products that inspire people and make a lasting impact."'),
  ('about.mission', '"To develop exceptional games, intelligent applications and innovative digital products by combining engineering, design and imagination."');

insert into public.site_settings (key, value) values
  ('social', '{"instagram":"","youtube":"","x":"","linkedin":""}'),
  ('contact', '{"email":"","phone":"","address":""}');

-- Bios are proposed text pending company approval
insert into public.team_members (name, designation, bio, sort_order) values
  ('SHAHRUKH','Founder & CEO','Responsible for company vision, strategic direction, product development and overall leadership.',1),
  ('SHAHAB','Co-Founder & COO','Responsible for operational management, coordination and execution of company activities.',2),
  ('FAHAD','Marketing & Media Head','Responsible for media strategy, marketing, brand communication and promotional activities.',3);

insert into public.projects (slug, name, short_description, category, status, is_featured, is_published) values
  ('celestial-chess','Celestial Chess','Our first showcase project. Details to be added by the team.','games','in_development',true,true);
