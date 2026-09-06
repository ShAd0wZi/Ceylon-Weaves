-- Seed script for Ceylon Weaves Products

insert into products (slug, name, price, category, images, description)
values
  ('classic-kandyan-saree-red', 'Classic Kandyan Saree - Red & Gold', 85.00, 'Sarees', array['https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop'], 'Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans.'),
  ('dumbara-weave-kurtha', 'Dumbara Weave Kurtha', 45.00, 'Kurthas & Blouses', array['https://images.unsplash.com/photo-1583391733958-d19f0b36e2f1?q=80&w=2670&auto=format&fit=crop'], 'Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans.'),
  ('striped-cotton-sarong', 'Striped Cotton Sarong', 25.00, 'Sarongs & Lungis', array['https://images.unsplash.com/photo-1596455607563-ad6193f76b19?q=80&w=2670&auto=format&fit=crop'], 'Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans.'),
  ('raw-cotton-handloom-shirt', 'Raw Cotton Handloom Shirt', 55.00, 'Handloom Shirts', array['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=2670&auto=format&fit=crop'], 'Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans.'),
  ('geometric-cushion-cover', 'Geometric Cushion Cover Set', 35.00, 'Home Textiles', array['https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=2574&auto=format&fit=crop'], 'Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans.'),
  ('woven-bead-necklace', 'Woven Bead Necklace', 20.00, 'Jewelry', array['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2670&auto=format&fit=crop'], 'Authentic Sri Lankan handloom woven with care. This piece embodies the rich textile heritage of our artisans.')
on conflict (slug) do nothing;
