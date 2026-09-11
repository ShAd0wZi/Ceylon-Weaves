-- Insert all 9 current products
insert into products (slug, name, description, price, category, images, variants, is_bestseller)
values
  -- 1. Cotton Shirt
  (
    'cotton-shirt',
    'Cotton Shirt',
    'Classic handcrafted cotton shirt available in various collar and chest sizes.',
    17.00,
    'Shirts',
    array[]::text[],
    '[
      {"size": "Small", "collar": "14", "price": 17.00},
      {"size": "Small", "collar": "14.5", "price": 17.00},
      {"size": "Medium", "collar": "15", "price": 18.00},
      {"size": "Medium", "collar": "15.5", "price": 18.00},
      {"size": "Large", "collar": "16", "price": 20.00},
      {"size": "Large", "collar": "16.5", "price": 20.00},
      {"size": "XL", "collar": "17", "price": 21.00},
      {"size": "2XL", "collar": "17.5", "price": 21.00},
      {"size": "3XL", "collar": "18", "price": 23.00},
      {"size": "4XL", "collar": "18.5", "price": 25.00},
      {"size": "5XL", "collar": "19", "price": 27.00},
      {"size": "6XL", "collar": "19.5", "price": 27.00}
    ]'::jsonb,
    false
  ),

  -- 2. Kurutha (Normal Height)
  (
    'kurutha-normal-height',
    'Kurutha (Normal Height)',
    'Traditional normal-height Kurutha tailored for regular fit and everyday comfort.',
    18.00,
    'Kuruthas',
    array[]::text[],
    '[
      {"size": "Small", "price": 18.00},
      {"size": "Medium", "price": 18.00},
      {"size": "Large", "price": 20.00},
      {"size": "XL", "price": 20.00},
      {"size": "2XL", "price": 22.00},
      {"size": "3XL", "price": 23.00},
      {"size": "4XL", "price": 23.00},
      {"size": "5XL", "price": 25.00}
    ]'::jsonb,
    false
  ),

  -- 3. Necklace
  (
    'necklace',
    'Necklace',
    'Handcrafted traditional statement necklace available in small and large designs.',
    7.50,
    'Jewelry',
    array[]::text[],
    '[
      {"size": "Small", "price": 7.50},
      {"size": "Large", "price": 9.00}
    ]'::jsonb,
    false
  ),

  -- 4. Earrings
  (
    'earrings',
    'Earrings',
    'Handmade artisan earrings featuring traditional craft elements.',
    1.50,
    'Jewelry',
    array[]::text[],
    '[]'::jsonb,
    false
  ),

  -- 5. Brooches
  (
    'brooches',
    'Brooches',
    'Intricately designed decorative accessory pins.',
    1.50,
    'Accessories',
    array[]::text[],
    '[]'::jsonb,
    false
  ),

  -- 6. Dumbara Rata Cushion Cover
  (
    'dumbara-rata-cushion-cover',
    'Dumbara Rata Cushion Cover',
    'Authentic Dumbara pattern woven cushion cover showcasing heritage Sri Lankan weaving techniques.',
    13.00,
    'Home Decor',
    array[]::text[],
    '[]'::jsonb,
    false
  ),

  -- 7. Gray Cloth Bag
  (
    'gray-cloth-bag',
    'Gray Cloth Bag',
    'Lightweight, durable gray cloth tote bag suitable for daily essentials.',
    7.00,
    'Bags',
    array[]::text[],
    '[]'::jsonb,
    false
  ),

  -- 8. Handloom Lunch Bag
  (
    'handloom-lunch-bag',
    'Handloom Lunch Bag',
    'Compact, eco-friendly woven handloom lunch carrier bag.',
    6.00,
    'Bags',
    array[]::text[],
    '[]'::jsonb,
    false
  ),

  -- 9. Handloom Travelling Bag
  (
    'handloom-travelling-bag',
    'Handloom Travelling Bag',
    'Spacious handloom woven travel bag designed for weekend trips and getaways.',
    23.00,
    'Bags',
    array[]::text[],
    '[]'::jsonb,
    false
  );