(function () {
  const catalog = {
    "cheesy beef enchilada skillet": {
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
      seasonings: "cumin, chili powder, garlic powder, salt, pepper",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "enchilada sauce", qty: 2, unit: "cans" },
        { name: "shredded cheese", qty: 12, unit: "oz" },
        { name: "tortillas", qty: 12, unit: "count" },
      ],
    },
    "honey garlic pork tenderloin": {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80",
      seasonings: "honey, garlic powder, ginger, pepper",
      items: [
        { name: "pork tenderloin", qty: 1.5, unit: "lb" },
        { name: "broccoli", qty: 1, unit: "bag" },
        { name: "rice", qty: 2, unit: "cups dry" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
      ],
    },
    "chicken fajita rice skillet": {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      seasonings: "fajita seasoning, cumin, lime juice, salt",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 4, unit: "count" },
        { name: "white rice", qty: 2, unit: "cups dry" },
        { name: "lime", qty: 2, unit: "count" },
      ],
    },
    "cajun chicken pasta": {
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a58d9?w=600&q=80",
      seasonings: "Cajun seasoning, garlic powder, paprika",
      items: [
        { name: "chicken thighs", qty: 1.5, unit: "lb" },
        { name: "penne pasta", qty: 1, unit: "lb" },
        { name: "heavy cream", qty: 1, unit: "pint" },
        { name: "bell peppers", qty: 2, unit: "count" },
      ],
    },
    "loaded beef nachos": {
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
      seasonings: "taco seasoning, cumin, garlic powder",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "tortilla chips", qty: 1, unit: "bag" },
        { name: "shredded cheese", qty: 12, unit: "oz" },
        { name: "salsa", qty: 1, unit: "jar" },
      ],
    },
    "greek lemon chicken + potatoes": {
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80",
      seasonings: "oregano, garlic powder, salt, pepper",
      items: [
        { name: "chicken leg quarters", qty: 3, unit: "lb" },
        { name: "potatoes", qty: 2, unit: "lb" },
        { name: "lemon", qty: 2, unit: "count" },
        { name: "olive oil", qty: 3, unit: "tbsp" },
      ],
    },
    "korean bbq beef bowls": {
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80",
      seasonings: "gochujang, garlic, ginger, sesame oil",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "cucumber", qty: 1, unit: "each" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
      ],
    },
    "baked chicken taquitos": {
      image: "https://images.unsplash.com/photo-1598103442097-8bb7847cc661?w=600&q=80",
      seasonings: "cumin, chili powder, garlic, lime",
      items: [
        { name: "shredded chicken", qty: 3, unit: "lb cooked" },
        { name: "corn tortillas", qty: 12, unit: "count" },
        { name: "cheese", qty: 8, unit: "oz" },
        { name: "oil spray", qty: 1, unit: "can" },
      ],
    },
    "meatball marinara subs": {
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
      seasonings: "Italian seasoning, garlic powder, salt, pepper",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "sub rolls", qty: 4, unit: "count" },
        { name: "marinara sauce", qty: 1, unit: "jar" },
        { name: "mozzarella", qty: 8, unit: "oz" },
      ],
    },
    "philly cheesesteak skillet": {
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
      seasonings: "salt, pepper, onion powder",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 3, unit: "count" },
        { name: "provolone", qty: 8, unit: "oz" },
        { name: "garlic powder", qty: 1, unit: "tbsp" },
      ],
    },
    "orange glazed chicken + rice": {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80",
      seasonings: "garlic powder, ginger, cornstarch, pepper flakes",
      items: [
        { name: "chicken thighs", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "orange juice", qty: 1, unit: "cup" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
      ],
    },
    "chicken alfredo penne": {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      seasonings: "garlic powder, Italian seasoning, salt, pepper",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "penne pasta", qty: 1, unit: "lb" },
        { name: "heavy cream", qty: 1, unit: "pint" },
        { name: "parmesan", qty: 6, unit: "oz" },
      ],
    },
    "stovetop pork carnitas": {
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a58d9?w=600&q=80",
      seasonings: "cumin, oregano, chili powder, garlic, salt",
      items: [
        { name: "pork shoulder", qty: 3, unit: "lb" },
        { name: "tortillas", qty: 12, unit: "count" },
        { name: "cilantro", qty: 1, unit: "bunch" },
        { name: "lime", qty: 3, unit: "count" },
      ],
    },
    "bbq chicken quesadillas": {
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
      seasonings: "garlic powder, smoked paprika",
      items: [
        { name: "cooked chicken", qty: 3, unit: "lb" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "bbq sauce", qty: 1, unit: "bottle" },
        { name: "cheese", qty: 12, unit: "oz" },
      ],
    },
    "steak fajitas": {
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80",
      seasonings: "cumin, chili powder, lime, garlic, salt",
      items: [
        { name: "skirt steak", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 4, unit: "count" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "lime", qty: 2, unit: "count" },
      ],
    },
    "creamy tuscan chicken": {
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80",
      seasonings: "Italian seasoning, garlic powder, basil",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "sun-dried tomatoes", qty: 1, unit: "jar" },
        { name: "heavy cream", qty: 1, unit: "cup" },
        { name: "spinach", qty: 5, unit: "oz" },
      ],
    },
    "beef and broccoli stir fry": {
      image: "https://images.unsplash.com/photo-1598103442097-8bb7847cc661?w=600&q=80",
      seasonings: "garlic, ginger, cornstarch, sesame oil",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "broccoli", qty: 1, unit: "bag" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
      ],
    },
    "chicken guacamole quesadillas": {
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
      seasonings: "cumin, lime juice, salt, pepper",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "guacamole", qty: 1, unit: "tub" },
        { name: "cheese", qty: 12, unit: "oz" },
      ],
    },
    "jalapeno popper chicken": {
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
      seasonings: "garlic powder, salt, pepper, paprika",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "cream cheese", qty: 8, unit: "oz" },
        { name: "jalapenos", qty: 4, unit: "count" },
        { name: "bacon", qty: 6, unit: "slices" },
      ],
    },
    "beef shepherd pie": {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80",
      seasonings: "Worcestershire, thyme, garlic powder, salt",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "potatoes", qty: 2, unit: "lb" },
        { name: "frozen mixed vegetables", qty: 12, unit: "oz" },
        { name: "beef broth", qty: 2, unit: "cups" },
      ],
    },
    "beef stroganoff noodles": {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      seasonings: "paprika, garlic powder, salt, pepper",
      items: [
        { name: "sirloin or ground beef", qty: 1.5, unit: "lb" },
        { name: "egg noodles", qty: 12, unit: "oz" },
        { name: "sour cream", qty: 1, unit: "cup" },
        { name: "bell peppers", qty: 2, unit: "count" },
      ],
    },
    "baked chicken cordon bleu": {
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a58d9?w=600&q=80",
      seasonings: "salt, pepper, garlic powder, parsley",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "deli ham", qty: 8, unit: "oz" },
        { name: "swiss cheese", qty: 8, unit: "oz" },
        { name: "breadcrumbs", qty: 1, unit: "cup" },
      ],
    },
    "chimichurri steak + fries": {
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
      seasonings: "oregano, garlic, red pepper flakes, vinegar",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "potatoes", qty: 2, unit: "lb" },
        { name: "parsley", qty: 1, unit: "bunch" },
        { name: "olive oil", qty: 0.25, unit: "cup" },
      ],
    },
    "peanut chicken noodles": {
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80",
      seasonings: "lime juice, garlic, ginger, honey",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "stir fry noodles", qty: 12, unit: "oz" },
        { name: "peanut butter", qty: 0.5, unit: "cup" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
      ],
    },
    "carnitas burrito bowls": {
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80",
      seasonings: "cumin, oregano, chili powder, lime",
      items: [
        { name: "pork shoulder", qty: 2, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "salsa", qty: 1, unit: "jar" },
        { name: "sour cream", qty: 8, unit: "oz" },
      ],
    },
    "chicken gyro plates": {
      image: "https://images.unsplash.com/photo-1598103442097-8bb7847cc661?w=600&q=80",
      seasonings: "oregano, garlic powder, lemon juice, dill",
      items: [
        { name: "chicken thighs", qty: 1.5, unit: "lb" },
        { name: "pita bread", qty: 6, unit: "count" },
        { name: "greek yogurt", qty: 16, unit: "oz" },
        { name: "cucumber", qty: 1, unit: "each" },
      ],
    },
    "beef kofta kebabs": {
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
      seasonings: "cumin, coriander, paprika, garlic, salt",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 2, unit: "count" },
        { name: "pita bread", qty: 4, unit: "count" },
        { name: "tzatziki", qty: 8, unit: "oz" },
      ],
    },
    "chicken bacon ranch bake": {
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
      seasonings: "garlic powder, pepper, paprika",
      items: [
        { name: "chicken thighs", qty: 2, unit: "lb" },
        { name: "bacon", qty: 8, unit: "slices" },
        { name: "ranch dressing", qty: 1, unit: "bottle" },
        { name: "cheddar", qty: 8, unit: "oz" },
      ],
    },
    "lasagna roll ups": {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80",
      seasonings: "Italian seasoning, garlic powder, salt, pepper",
      items: [
        { name: "lasagna noodles", qty: 12, unit: "count" },
        { name: "ground beef", qty: 1, unit: "lb" },
        { name: "ricotta", qty: 15, unit: "oz" },
        { name: "marinara", qty: 1, unit: "jar" },
      ],
    },
    "stuffed bell peppers": {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      seasonings: "Italian seasoning, garlic powder, salt",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 6, unit: "count" },
        { name: "white rice", qty: 1, unit: "cup dry" },
        { name: "marinara", qty: 1, unit: "jar" },
      ],
    },
    "chicken parm sliders": {
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a58d9?w=600&q=80",
      seasonings: "Italian seasoning, garlic powder, salt",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "slider buns", qty: 8, unit: "count" },
        { name: "marinara", qty: 1, unit: "jar" },
        { name: "mozzarella", qty: 8, unit: "oz" },
      ],
    },
    "baked beef chimichangas": {
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
      seasonings: "taco seasoning, cumin, chili powder",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "large tortillas", qty: 6, unit: "count" },
        { name: "shredded cheese", qty: 12, unit: "oz" },
        { name: "salsa", qty: 1, unit: "jar" },
      ],
    },
    "mongolian beef + rice": {
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80",
      seasonings: "garlic, ginger, green onion, cornstarch",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
        { name: "brown sugar", qty: 0.25, unit: "cup" },
      ],
    },
    "chicken tetrazzini": {
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80",
      seasonings: "garlic powder, thyme, salt, pepper",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "linguine", qty: 12, unit: "oz" },
        { name: "bell peppers", qty: 2, unit: "count" },
        { name: "heavy cream", qty: 1, unit: "cup" },
      ],
    },
    "pork fried rice": {
      image: "https://images.unsplash.com/photo-1598103442097-8bb7847cc661?w=600&q=80",
      seasonings: "soy sauce, garlic, ginger, sesame oil",
      items: [
        { name: "pork chops", qty: 1.5, unit: "lb" },
        { name: "day-old rice", qty: 4, unit: "cups cooked" },
        { name: "eggs", qty: 3, unit: "count" },
        { name: "frozen peas", qty: 12, unit: "oz" },
      ],
    },
    "blackened chicken tacos": {
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
      seasonings: "blackening or Cajun spice, cumin, garlic",
      items: [
        { name: "chicken thighs", qty: 1.5, unit: "lb" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "coleslaw mix", qty: 1, unit: "bag" },
        { name: "lime", qty: 2, unit: "count" },
      ],
    },
    "beef burrito bowls": {
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
      seasonings: "taco seasoning, cumin, lime, salt",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "salsa", qty: 1, unit: "jar" },
        { name: "shredded cheese", qty: 8, unit: "oz" },
      ],
    },
    "chicken marsala cream": {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80",
      seasonings: "thyme, garlic powder, salt, pepper",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "marsala wine", qty: 0.5, unit: "cup" },
        { name: "heavy cream", qty: 0.5, unit: "cup" },
        { name: "bell peppers", qty: 1, unit: "count" },
      ],
    },
    "penne vodka chicken": {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      seasonings: "garlic, red pepper flakes, Italian seasoning",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "penne", qty: 1, unit: "lb" },
        { name: "tomato sauce", qty: 1, unit: "jar" },
        { name: "heavy cream", qty: 1, unit: "cup" },
      ],
    },
    "oven chicken tenders + fries": {
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a58d9?w=600&q=80",
      seasonings: "salt, pepper, garlic powder, paprika",
      items: [
        { name: "chicken tenders", qty: 2, unit: "lb" },
        { name: "frozen fries", qty: 2, unit: "lb" },
        { name: "breadcrumbs", qty: 2, unit: "cups" },
        { name: "eggs", qty: 2, unit: "count" },
      ],
    },
    "beef tamale casserole": {
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
      seasonings: "cumin, chili powder, garlic powder",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "corn muffin mix", qty: 2, unit: "boxes" },
        { name: "enchilada sauce", qty: 2, unit: "cans" },
        { name: "corn", qty: 15, unit: "oz" },
      ],
    },
    "shawarma chicken rice": {
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80",
      seasonings: "cumin, paprika, turmeric, garlic",
      items: [
        { name: "chicken thighs", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "greek yogurt", qty: 16, unit: "oz" },
        { name: "tomato", qty: 2, unit: "count" },
      ],
    },
    "al pastor pork tacos": {
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80",
      seasonings: "chili powder, cumin, oregano, garlic",
      items: [
        { name: "pork shoulder", qty: 2, unit: "lb" },
        { name: "pineapple", qty: 1, unit: "can or fresh" },
        { name: "tortillas", qty: 12, unit: "count" },
        { name: "cilantro", qty: 1, unit: "bunch" },
      ],
    },
    "baked garlic parmesan wings": {
      image: "https://images.unsplash.com/photo-1598103442097-8bb7847cc661?w=600&q=80",
      seasonings: "salt, pepper, Italian seasoning, parsley",
      items: [
        { name: "chicken wings", qty: 3, unit: "lb" },
        { name: "parmesan", qty: 1, unit: "cup" },
        { name: "butter", qty: 4, unit: "tbsp" },
        { name: "garlic powder", qty: 2, unit: "tbsp" },
      ],
    },
    "beef empanada skillet pie": {
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
      seasonings: "cumin, paprika, garlic, chili powder",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "refrigerated biscuits", qty: 2, unit: "tubes" },
        { name: "bell peppers", qty: 2, unit: "count" },
        { name: "shredded cheese", qty: 8, unit: "oz" },
      ],
    },
    "cheese manicotti": {
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
      seasonings: "Italian seasoning, garlic powder, parsley, salt",
      items: [
        { name: "manicotti shells", qty: 12, unit: "count" },
        { name: "ricotta", qty: 15, unit: "oz" },
        { name: "mozzarella", qty: 8, unit: "oz" },
        { name: "marinara", qty: 2, unit: "jars" },
      ],
    },
    "steak quesadillas": {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80",
      seasonings: "salt, pepper, garlic powder, lime",
      items: [
        { name: "sirloin steak", qty: 1, unit: "lb" },
        { name: "tortillas", qty: 6, unit: "count" },
        { name: "shredded cheese", qty: 12, unit: "oz" },
        { name: "bell peppers", qty: 1, unit: "count" },
      ],
    },
    "ground beef bulgogi bowls": {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      seasonings: "garlic, ginger, sesame seeds, green onion",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "soy sauce", qty: 1, unit: "bottle" },
        { name: "brown sugar", qty: 0.25, unit: "cup" },
      ],
    },
    "chicken fried rice": {
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a58d9?w=600&q=80",
      seasonings: "soy sauce, garlic, ginger, sesame oil",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "cooked rice", qty: 4, unit: "cups" },
        { name: "eggs", qty: 3, unit: "count" },
        { name: "frozen peas", qty: 12, unit: "oz" },
      ],
    },
    "smoked sausage pepper pasta": {
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
      seasonings: "Italian seasoning, fennel, garlic powder, pepper flakes",
      items: [
        { name: "smoked sausage", qty: 1, unit: "lb" },
        { name: "penne", qty: 1, unit: "lb" },
        { name: "bell peppers", qty: 2, unit: "count" },
        { name: "marinara", qty: 1, unit: "jar" },
      ],
    },
  };
  const recipes = {
    "cheesy beef enchilada skillet": {
      pitch: "Melty enchilada skillet—no rolling required.",
      tags: ["beef", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "honey garlic pork tenderloin": {
      pitch: "Sticky glaze on pork—serve with veggies or rice.",
      tags: ["pork", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "chicken fajita rice skillet": {
      pitch: "One-pan fajita chicken and rice.",
      tags: ["chicken", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "cajun chicken pasta": {
      pitch: "Creamy Cajun pasta with seared chicken.",
      tags: ["chicken", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "loaded beef nachos": {
      pitch: "Sheet-pan nachos for real dinner.",
      tags: ["beef", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "greek lemon chicken + potatoes": {
      pitch: "Roasted lemon chicken and potatoes.",
      tags: ["chicken"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "korean bbq beef bowls": {
      pitch: "Sweet beef over rice with cucumber.",
      tags: ["beef", "asian"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "baked chicken taquitos": {
      pitch: "Crispy rolled tacos from the oven.",
      tags: ["chicken", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "meatball marinara subs": {
      pitch: "Meatball sandwiches with melted mozzarella.",
      tags: ["beef", "pasta", "quick"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "philly cheesesteak skillet": {
      pitch: "Steak, peppers, and provolone in one pan.",
      tags: ["beef", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "orange glazed chicken + rice": {
      pitch: "Takeout-style orange chicken at home.",
      tags: ["chicken", "asian"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "chicken alfredo penne": {
      pitch: "Classic Alfredo with sliced chicken.",
      tags: ["chicken", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "stovetop pork carnitas": {
      pitch: "Crispy pork for tacos or bowls.",
      tags: ["pork", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "bbq chicken quesadillas": {
      pitch: "BBQ chicken and melted cheese.",
      tags: ["chicken", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "steak fajitas": {
      pitch: "Sizzling steak strips with peppers.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "creamy tuscan chicken": {
      pitch: "Sun-dried tomato cream sauce.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "beef and broccoli stir fry": {
      pitch: "Takeout stir-fry over rice.",
      tags: ["beef", "asian", "quick"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "chicken guacamole quesadillas": {
      pitch: "Chicken, cheese, and guac quesadillas.",
      tags: ["chicken", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "jalapeno popper chicken": {
      pitch: "Cream cheese and jalapeño stuffed breasts.",
      tags: ["chicken"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "beef shepherd pie": {
      pitch: "Beef and veg under mashed potatoes.",
      tags: ["beef"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "beef stroganoff noodles": {
      pitch: "Sour-cream beef over egg noodles.",
      tags: ["beef", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "baked chicken cordon bleu": {
      pitch: "Ham and Swiss baked inside chicken.",
      tags: ["chicken"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "chimichurri steak + fries": {
      pitch: "Herby sauce on steak with oven fries.",
      tags: ["beef"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "peanut chicken noodles": {
      pitch: "Peanut-lime noodles—soy only, no fish sauce.",
      tags: ["chicken", "asian"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "carnitas burrito bowls": {
      pitch: "Crispy pork over rice with toppings.",
      tags: ["pork", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "chicken gyro plates": {
      pitch: "Seasoned chicken, tzatziki, pita.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "beef kofta kebabs": {
      pitch: "Spiced beef skewers—grill or broil.",
      tags: ["beef"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "chicken bacon ranch bake": {
      pitch: "Ranch, bacon, cheese bake.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "lasagna roll ups": {
      pitch: "Individual lasagna rolls—easy portions.",
      tags: ["beef", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "stuffed bell peppers": {
      pitch: "Beef and rice stuffed peppers.",
      tags: ["beef", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "chicken parm sliders": {
      pitch: "Slider-sized chicken parm.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "baked beef chimichangas": {
      pitch: "Baked crispy burritos.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "mongolian beef + rice": {
      pitch: "Sweet garlicky beef—fast skillet.",
      tags: ["beef", "asian"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "chicken tetrazzini": {
      pitch: "Creamy chicken pasta bake—no mushrooms.",
      tags: ["chicken", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "pork fried rice": {
      pitch: "Classic fried rice with pork.",
      tags: ["pork", "asian", "quick"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "blackened chicken tacos": {
      pitch: "Bold spice-rubbed chicken tacos.",
      tags: ["chicken", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "beef burrito bowls": {
      pitch: "Build-your-own beef bowls.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "chicken marsala cream": {
      pitch: "Marsala cream over chicken—no mushrooms.",
      tags: ["chicken"],
      steps: [
        "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
        "Season protein with the listed spices and a little oil.",
        "Cook to safe temperature (165°F chicken; pork fully cooked).",
        "Rest meat a few minutes before slicing; serve with sides.",
      ],
    },
    "penne vodka chicken": {
      pitch: "Pink sauce pasta with chicken.",
      tags: ["chicken", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "oven chicken tenders + fries": {
      pitch: "Baked tenders and fries.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "beef tamale casserole": {
      pitch: "Tamale filling with cornbread top.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "shawarma chicken rice": {
      pitch: "Warm spices, garlic yogurt, rice plates.",
      tags: ["chicken", "asian"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "al pastor pork tacos": {
      pitch: "Pineapple-chili pork tacos.",
      tags: ["pork", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "baked garlic parmesan wings": {
      pitch: "Garlic parm wings from the oven.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep protein and vegetables—slice everything similar size.",
        "Cook protein in a hot oiled pan with the listed seasonings.",
        "Add sides or sauce in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "beef empanada skillet pie": {
      pitch: "Empanada flavor under biscuit crust.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "cheese manicotti": {
      pitch: "Stuffed pasta tubes baked with marinara.",
      tags: ["pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "steak quesadillas": {
      pitch: "Steak and cheese quesadillas.",
      tags: ["beef", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or layer rice in bowls as the recipe calls for.",
        "Add cheese, salsa, slaw, or sauce while everything is hot.",
        "Finish with lime juice and serve right away.",
      ],
    },
    "ground beef bulgogi bowls": {
      pitch: "Sweet soy ground beef bowls.",
      tags: ["beef", "asian", "quick"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "chicken fried rice": {
      pitch: "Egg, peas, and chicken fried rice.",
      tags: ["chicken", "asian", "quick"],
      steps: [
        "Cook rice or noodles per package directions.",
        "Stir-fry protein over high heat with garlic and ginger.",
        "Add soy, honey, brown sugar, or peanut sauce until glossy.",
        "Serve over rice or toss noodles; add sesame oil if using.",
      ],
    },
    "smoked sausage pepper pasta": {
      pitch: "Sausage and peppers with penne.",
      tags: ["pasta", "quick"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Sear seasoned protein in a large skillet with a little oil.",
        "Add sauces and simmer; toss with pasta, loosening with pasta water.",
        "Taste salt and pepper; serve hot.",
      ],
    },
  };
  Object.assign(window.MEALBOX_SEED.mealCatalog, catalog);
  Object.assign(window.MEALBOX_RECIPES, recipes);
})();
