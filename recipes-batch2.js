(function () {
  const catalog = {
    "classic taco salad": {
      image: "pexels:2641883",
      seasonings: "cumin, chili powder, garlic powder, salt, lime",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "romaine lettuce", qty: 2, unit: "heads" },
        { name: "shredded cheese", qty: 12, unit: "oz" },
        { name: "tortilla chips", qty: 1, unit: "bag" },
        { name: "salsa", qty: 1, unit: "jar" },
        { name: "sour cream", qty: 8, unit: "oz" },
      ],
    },
    "frozen tender chicken salad": {
      image: "pexels:2233348",
      seasonings: "salt, pepper, smoked paprika, garlic powder",
      items: [
        { name: "frozen chicken tenders", qty: 2, unit: "lb" },
        { name: "romaine lettuce", qty: 2, unit: "heads" },
        { name: "cherry tomatoes", qty: 1, unit: "pint" },
        { name: "shredded cheese", qty: 8, unit: "oz" },
        { name: "ranch dressing", qty: 1, unit: "bottle" },
      ],
    },
    "garlic butter ribeye dinner": {
      image: "pexels:769289",
      seasonings: "salt, pepper, olive oil",
      items: [
        { name: "ribeye steak", qty: 2, unit: "lb" },
        { name: "butter", qty: 4, unit: "tbsp" },
        { name: "garlic", qty: 4, unit: "cloves" },
        { name: "potatoes", qty: 2, unit: "lb" },
        { name: "parsley", qty: 1, unit: "bunch" },
      ],
    },
    "ny strip + roasted potatoes": {
      image: "pexels:361184",
      seasonings: "salt, pepper, rosemary, olive oil",
      items: [
        { name: "ny strip steak", qty: 1.5, unit: "lb" },
        { name: "potatoes", qty: 2, unit: "lb" },
        { name: "butter", qty: 3, unit: "tbsp" },
        { name: "garlic powder", qty: 1, unit: "tbsp" },
      ],
    },
    "pepper crusted sirloin": {
      image: "pexels:36169532",
      seasonings: "salt, garlic powder, olive oil",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "coarse black pepper", qty: 2, unit: "tbsp" },
        { name: "butter", qty: 3, unit: "tbsp" },
        { name: "asparagus or green beans", qty: 1, unit: "bag" },
      ],
    },
    "balsamic glazed flank steak": {
      image: "pexels:32906204",
      seasonings: "salt, pepper, garlic powder, thyme",
      items: [
        { name: "flank steak", qty: 1.5, unit: "lb" },
        { name: "balsamic vinegar", qty: 0.5, unit: "cup" },
        { name: "brown sugar", qty: 2, unit: "tbsp" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
      ],
    },
    "chili lime skirt steak bowls": {
      image: "pexels:2696067",
      seasonings: "cumin, chili powder, garlic, salt, cilantro",
      items: [
        { name: "skirt steak", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "lime", qty: 4, unit: "count" },
        { name: "salsa", qty: 1, unit: "jar" },
      ],
    },
    "teriyaki steak tips + rice": {
      image: "pexels:35353891",
      seasonings: "ginger, garlic, sesame oil, green onion",
      items: [
        { name: "sirloin or tri-tip", qty: 1.5, unit: "lb" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "teriyaki sauce", qty: 1, unit: "bottle" },
        { name: "broccoli", qty: 1, unit: "bag" },
      ],
    },
    "cast iron steak bites": {
      image: "pexels:12916865",
      seasonings: "salt, pepper, parsley, olive oil",
      items: [
        { name: "sirloin steak", qty: 2, unit: "lb" },
        { name: "butter", qty: 4, unit: "tbsp" },
        { name: "garlic powder", qty: 2, unit: "tsp" },
        { name: "baguette or rolls", qty: 4, unit: "count" },
      ],
    },
    "ranch steak chopped salad": {
      image: "pexels:4726114",
      seasonings: "salt, pepper, smoked paprika",
      items: [
        { name: "sirloin steak", qty: 1, unit: "lb" },
        { name: "romaine lettuce", qty: 2, unit: "heads" },
        { name: "cherry tomatoes", qty: 1, unit: "pint" },
        { name: "ranch dressing", qty: 1, unit: "bottle" },
        { name: "shredded cheese", qty: 8, unit: "oz" },
      ],
    },
    "loaded steak nachos": {
      image: "pexels:1639562",
      seasonings: "cumin, chili powder, garlic, salt",
      items: [
        { name: "sirloin steak", qty: 1, unit: "lb" },
        { name: "tortilla chips", qty: 1, unit: "bag" },
        { name: "shredded cheese", qty: 16, unit: "oz" },
        { name: "jalapenos", qty: 4, unit: "count" },
        { name: "salsa", qty: 1, unit: "jar" },
      ],
    },
    "coffee chili rubbed sirloin": {
      image: "pexels:1199957",
      seasonings: "salt, pepper, garlic powder, cumin",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "instant coffee", qty: 1, unit: "tbsp" },
        { name: "chili powder", qty: 1, unit: "tbsp" },
        { name: "butter", qty: 3, unit: "tbsp" },
        { name: "sweet potatoes", qty: 2, unit: "lb" },
      ],
    },
    "hawaiian glazed steak cubes": {
      image: "pexels:3318132",
      seasonings: "ginger, garlic, pepper flakes",
      items: [
        { name: "sirloin steak", qty: 1.5, unit: "lb" },
        { name: "pineapple juice", qty: 1, unit: "cup" },
        { name: "soy sauce", qty: 0.25, unit: "cup" },
        { name: "basmati rice", qty: 2, unit: "cups dry" },
        { name: "brown sugar", qty: 2, unit: "tbsp" },
      ],
    },
    "steak cheddar grits bowls": {
      image: "pexels:5338620",
      seasonings: "salt, pepper, garlic powder, hot sauce optional",
      items: [
        { name: "sirloin steak", qty: 1, unit: "lb" },
        { name: "quick grits", qty: 2, unit: "cups dry" },
        { name: "cheddar", qty: 12, unit: "oz" },
        { name: "butter", qty: 4, unit: "tbsp" },
      ],
    },
    "herb crust strip steak": {
      image: "pexels:3622473",
      seasonings: "salt, pepper, garlic powder, olive oil",
      items: [
        { name: "ny strip", qty: 1.5, unit: "lb" },
        { name: "breadcrumbs", qty: 1, unit: "cup" },
        { name: "parsley", qty: 1, unit: "bunch" },
        { name: "parmesan", qty: 4, unit: "oz" },
        { name: "green beans", qty: 1, unit: "bag" },
      ],
    },
    "steak philly rice bowls": {
      image: "pexels:12844416",
      seasonings: "salt, pepper, garlic powder, Worcestershire",
      items: [
        { name: "sirloin steak", qty: 1, unit: "lb" },
        { name: "white rice", qty: 2, unit: "cups dry" },
        { name: "bell peppers", qty: 3, unit: "count" },
        { name: "provolone", qty: 8, unit: "oz" },
      ],
    },
    "bbq steak street tacos": {
      image: "pexels:4675366",
      seasonings: "salt, pepper, cumin, lime",
      items: [
        { name: "flank or skirt", qty: 1.5, unit: "lb" },
        { name: "flour tortillas", qty: 12, unit: "count" },
        { name: "bbq sauce", qty: 1, unit: "bottle" },
        { name: "coleslaw mix", qty: 1, unit: "bag" },
      ],
    },
    "country cube steak gravy": {
      image: "pexels:725993",
      seasonings: "salt, pepper, garlic powder, paprika",
      items: [
        { name: "cube steak", qty: 1.5, unit: "lb" },
        { name: "beef broth", qty: 2, unit: "cups" },
        { name: "flour", qty: 0.25, unit: "cup" },
        { name: "mashed potatoes", qty: 2, unit: "lb worth" },
      ],
    },
    "rosemary butter ribeye": {
      image: "pexels:1251198",
      seasonings: "salt, pepper, olive oil, garlic",
      items: [
        { name: "ribeye", qty: 2, unit: "lb" },
        { name: "butter", qty: 4, unit: "tbsp" },
        { name: "rosemary", qty: 2, unit: "sprigs" },
        { name: "baby potatoes", qty: 2, unit: "lb" },
      ],
    },
    "southwest chicken cobb salad": {
      image: "pexels:842571",
      seasonings: "salt, pepper, cumin, lime",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "romaine", qty: 2, unit: "heads" },
        { name: "corn", qty: 1, unit: "can drained" },
        { name: "bacon", qty: 6, unit: "slices" },
        { name: "ranch", qty: 1, unit: "bottle" },
      ],
    },
    "bbq ranch chopped salad": {
      image: "pexels:8166736",
      seasonings: "smoked paprika, garlic, salt",
      items: [
        { name: "chicken thighs", qty: 1.5, unit: "lb" },
        { name: "romaine", qty: 2, unit: "heads" },
        { name: "bbq sauce", qty: 1, unit: "bottle" },
        { name: "ranch", qty: 1, unit: "cup" },
        { name: "corn", qty: 1, unit: "can" },
      ],
    },
    "chef salad dinner platter": {
      image: "pexels:2424936",
      seasonings: "salt, pepper",
      items: [
        { name: "deli ham", qty: 12, unit: "oz" },
        { name: "turkey slices", qty: 12, unit: "oz" },
        { name: "hard boiled eggs", qty: 4, unit: "count" },
        { name: "romaine", qty: 2, unit: "heads" },
        { name: "cheddar", qty: 8, unit: "oz" },
        { name: "ranch or Italian", qty: 1, unit: "bottle" },
      ],
    },
    "greek chicken salad bowls": {
      image: "pexels:1247677",
      seasonings: "oregano, lemon, garlic, salt, olive oil",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "cucumber", qty: 2, unit: "count" },
        { name: "tomatoes", qty: 4, unit: "count" },
        { name: "feta", qty: 8, unit: "oz" },
        { name: "pita", qty: 4, unit: "count" },
      ],
    },
    "honey sriracha chicken bowls": {
      image: "pexels:5737683",
      seasonings: "soy sauce, garlic, ginger",
      items: [
        { name: "chicken thighs", qty: 2, unit: "lb" },
        { name: "rice", qty: 2, unit: "cups dry" },
        { name: "sriracha", qty: 2, unit: "tbsp" },
        { name: "honey", qty: 3, unit: "tbsp" },
        { name: "broccoli", qty: 1, unit: "bag" },
      ],
    },
    "loaded chicken baked potato": {
      image: "pexels:17600213",
      seasonings: "salt, pepper, ranch seasoning",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "russet potatoes", qty: 4, unit: "large" },
        { name: "bacon", qty: 8, unit: "slices" },
        { name: "cheddar", qty: 12, unit: "oz" },
        { name: "sour cream", qty: 8, unit: "oz" },
      ],
    },
    "crispy chicken ranch wraps": {
      image: "pexels:5931137",
      seasonings: "paprika, garlic, salt, pepper",
      items: [
        { name: "chicken tenders", qty: 2, unit: "lb" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "ranch", qty: 1, unit: "bottle" },
        { name: "lettuce", qty: 1, unit: "head" },
        { name: "shredded cheese", qty: 8, unit: "oz" },
      ],
    },
    "shredded chicken street tacos": {
      image: "pexels:4106488",
      seasonings: "cumin, chili powder, garlic, salt, cilantro",
      items: [
        { name: "chicken thighs", qty: 2, unit: "lb" },
        { name: "tortillas", qty: 12, unit: "count" },
        { name: "salsa", qty: 1, unit: "jar" },
        { name: "lime", qty: 4, unit: "count" },
      ],
    },
    "creamy spinach chicken pasta": {
      image: "pexels:7920177",
      seasonings: "Italian seasoning, garlic, salt, pepper",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "penne", qty: 1, unit: "lb" },
        { name: "spinach", qty: 10, unit: "oz" },
        { name: "heavy cream", qty: 1, unit: "cup" },
        { name: "parmesan", qty: 6, unit: "oz" },
      ],
    },
    "cheeseburger stuffed peppers": {
      image: "pexels:10825266",
      seasonings: "salt, pepper, garlic powder, pickle relish",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 6, unit: "count" },
        { name: "cheddar", qty: 12, unit: "oz" },
        { name: "ketchup", qty: 0.5, unit: "cup" },
      ],
    },
    "slow simmer beef barbacoa tacos": {
      image: "pexels:563663",
      seasonings: "cumin, oregano, chili powder, garlic, bay leaf",
      items: [
        { name: "chuck roast", qty: 3, unit: "lb" },
        { name: "beef broth", qty: 2, unit: "cups" },
        { name: "tortillas", qty: 16, unit: "count" },
        { name: "lime", qty: 4, unit: "count" },
      ],
    },
    "crunchy beef skillet tacos": {
      image: "pexels:3764646",
      seasonings: "taco seasoning, cumin, paprika",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "nacho cheese", qty: 15, unit: "oz" },
        { name: "lettuce", qty: 1, unit: "head" },
        { name: "sour cream", qty: 8, unit: "oz" },
      ],
    },
    "cheeseburger soup": {
      image: "pexels:17872439",
      seasonings: "salt, pepper, garlic powder, ketchup",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "potatoes", qty: 3, unit: "count" },
        { name: "cheddar", qty: 12, unit: "oz" },
        { name: "beef broth", qty: 4, unit: "cups" },
        { name: "pickles", qty: 0.5, unit: "cup" },
      ],
    },
    "italian meatball skillet bake": {
      image: "pexels:4943072",
      seasonings: "Italian seasoning, garlic, salt, pepper",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "marinara", qty: 2, unit: "jars" },
        { name: "mozzarella", qty: 12, unit: "oz" },
        { name: "penne", qty: 12, unit: "oz" },
      ],
    },
    "honey garlic pork chops": {
      image: "pexels:28402582",
      seasonings: "garlic, ginger, salt, pepper",
      items: [
        { name: "bone-in pork chops", qty: 6, unit: "count" },
        { name: "honey", qty: 0.25, unit: "cup" },
        { name: "soy sauce", qty: 0.25, unit: "cup" },
        { name: "rice", qty: 2, unit: "cups dry" },
      ],
    },
    "sheet pan sausage potatoes": {
      image: "pexels:3026808",
      seasonings: "Italian seasoning, paprika, garlic, salt",
      items: [
        { name: "smoked sausage", qty: 1.5, unit: "lb" },
        { name: "potatoes", qty: 2, unit: "lb" },
        { name: "bell peppers", qty: 3, unit: "count" },
        { name: "olive oil", qty: 3, unit: "tbsp" },
      ],
    },
    "honey bbq pulled pork sliders": {
      image: "pexels:6544370",
      seasonings: "paprika, garlic, salt, pepper",
      items: [
        { name: "pork shoulder", qty: 3, unit: "lb" },
        { name: "bbq sauce", qty: 1, unit: "bottle" },
        { name: "honey", qty: 0.25, unit: "cup" },
        { name: "slider buns", qty: 12, unit: "count" },
        { name: "coleslaw mix", qty: 1, unit: "bag" },
      ],
    },
    "carnitas cheese quesadillas": {
      image: "pexels:1256875",
      seasonings: "cumin, oregano, chili, garlic, lime",
      items: [
        { name: "pork shoulder", qty: 2, unit: "lb" },
        { name: "tortillas", qty: 8, unit: "count" },
        { name: "cheese", qty: 16, unit: "oz" },
        { name: "salsa", qty: 1, unit: "jar" },
      ],
    },
    "white queso chicken skillet": {
      image: "pexels:1437267",
      seasonings: "cumin, chili powder, garlic, cilantro",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "velveeta or melting cheese", qty: 16, unit: "oz" },
        { name: "rotel", qty: 1, unit: "can" },
        { name: "tortilla chips", qty: 1, unit: "bag" },
      ],
    },
    "spinach artichoke chicken bake": {
      image: "pexels:2233722",
      seasonings: "garlic, salt, pepper, Italian seasoning",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "artichoke hearts", qty: 14, unit: "oz" },
        { name: "spinach", qty: 10, unit: "oz" },
        { name: "cream cheese", qty: 8, unit: "oz" },
        { name: "mozzarella", qty: 12, unit: "oz" },
      ],
    },
    "one pot lasagna soup": {
      image: "pexels:30632960",
      seasonings: "Italian seasoning, garlic, basil, salt",
      items: [
        { name: "ground beef", qty: 1, unit: "lb" },
        { name: "lasagna noodles", qty: 12, unit: "sheets broken" },
        { name: "marinara", qty: 1, unit: "jar" },
        { name: "ricotta", qty: 15, unit: "oz" },
        { name: "mozzarella", qty: 8, unit: "oz" },
      ],
    },
    "taco stuffed bell peppers": {
      image: "pexels:15932423",
      seasonings: "taco seasoning, cumin, chili, garlic",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "bell peppers", qty: 6, unit: "count" },
        { name: "shredded cheese", qty: 12, unit: "oz" },
        { name: "salsa", qty: 1, unit: "jar" },
      ],
    },
    "king ranch chicken bake": {
      image: "pexels:2474661",
      seasonings: "cumin, chili powder, garlic, salt",
      items: [
        { name: "chicken breast", qty: 2, unit: "lb" },
        { name: "tortillas", qty: 12, unit: "count" },
        { name: "cheddar", qty: 12, unit: "oz" },
        { name: "cream of chicken soup", qty: 2, unit: "cans" },
        { name: "rotel", qty: 1, unit: "can" },
      ],
    },
    "grilled cheese tomato soup": {
      image: "pexels:70442",
      seasonings: "basil, garlic, salt, pepper",
      items: [
        { name: "bread", qty: 1, unit: "loaf" },
        { name: "american cheese", qty: 16, unit: "slices" },
        { name: "butter", qty: 6, unit: "tbsp" },
        { name: "canned tomatoes", qty: 28, unit: "oz" },
        { name: "heavy cream", qty: 0.5, unit: "cup" },
      ],
    },
    "lemon chicken piccata pasta": {
      image: "pexels:1633578",
      seasonings: "parsley, garlic, salt, pepper",
      items: [
        { name: "chicken breast", qty: 1.5, unit: "lb" },
        { name: "linguine", qty: 12, unit: "oz" },
        { name: "lemon", qty: 3, unit: "count" },
        { name: "capers", qty: 3, unit: "tbsp" },
        { name: "butter", qty: 4, unit: "tbsp" },
      ],
    },
    "beefy mexican rice casserole": {
      image: "pexels:2641883",
      seasonings: "taco seasoning, cumin, garlic, cilantro",
      items: [
        { name: "ground beef", qty: 1.5, unit: "lb" },
        { name: "white rice", qty: 1.5, unit: "cups dry" },
        { name: "salsa", qty: 1, unit: "jar" },
        { name: "cheddar", qty: 12, unit: "oz" },
        { name: "sour cream", qty: 8, unit: "oz" },
      ],
    },
  };
  const recipes = {
    "classic taco salad": {
      pitch: "Crunchy taco salad—lettuce, beef, cheese, the works.",
      tags: ["mexican", "salad", "quick"],
      steps: [
        "Brown ground beef with cumin, chili powder, garlic powder, and salt; drain fat. Stir in a splash of water if dry.",
        "Chop romaine; crush or use whole tortilla chips for the base on large plates or one family platter.",
        "Layer lettuce, hot beef, cheese, salsa, and sour cream. Add more chips on top right before eating so they stay crunchy.",
        "Finish with lime juice over everything; serve immediately.",
      ],
    },
    "frozen tender chicken salad": {
      pitch: "Bagged frozen tenders baked crispy on a big dinner salad.",
      tags: ["chicken", "salad", "quick"],
      steps: [
        "Bake frozen chicken tenders on a sheet pan at 425°F per bag directions until crisp and 165°F inside (flip halfway).",
        "While tenders bake, chop romaine, halve tomatoes, and shred cheese; set out ranch.",
        "Slice hot tenders into strips. Toss lettuce with a little ranch, top with tenders, tomatoes, and cheese.",
        "Drizzle more ranch; add pepper and extra paprika if you want. Eat while tenders are still warm.",
      ],
    },
    "garlic butter ribeye dinner": {
      pitch: "Pan-seared ribeye finished with garlic butter—steakhouse at home.",
      tags: ["steak", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "ny strip + roasted potatoes": {
      pitch: "Thick strip with crispy oven potatoes.",
      tags: ["steak"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "pepper crusted sirloin": {
      pitch: "Cracked pepper crust on juicy sirloin.",
      tags: ["steak"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "balsamic glazed flank steak": {
      pitch: "Sweet-tangy glaze on sliced flank.",
      tags: ["steak"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "chili lime skirt steak bowls": {
      pitch: "Skirt steak, rice, and lime—bold bowl night.",
      tags: ["steak", "mexican", "bowls"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "teriyaki steak tips + rice": {
      pitch: "Bite-size steak tips in teriyaki glaze.",
      tags: ["steak", "asian", "bowls"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "cast iron steak bites": {
      pitch: "Garlic herb steak cubes—fast and indulgent.",
      tags: ["steak", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "ranch steak chopped salad": {
      pitch: "Seared steak over chopped romaine and ranch.",
      tags: ["steak", "salad"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "loaded steak nachos": {
      pitch: "Steak strips on cheesy nachos—shareable dinner.",
      tags: ["steak", "mexican", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "coffee chili rubbed sirloin": {
      pitch: "Espresso-chili rub gives deep steak flavor.",
      tags: ["steak"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "hawaiian glazed steak cubes": {
      pitch: "Pineapple-soy glazed steak over rice.",
      tags: ["steak", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "steak cheddar grits bowls": {
      pitch: "Sliced steak on cheesy grits—comfort bowl.",
      tags: ["steak", "bowls"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "herb crust strip steak": {
      pitch: "Parsley-breadcrumb crust on strip steak.",
      tags: ["steak"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "steak philly rice bowls": {
      pitch: "Philly flavors over rice instead of a sub.",
      tags: ["steak", "bowls", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "bbq steak street tacos": {
      pitch: "BBQ-brushed steak in warm tortillas.",
      tags: ["steak", "mexican", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "country cube steak gravy": {
      pitch: "Pan-fried cube steaks with pepper gravy.",
      tags: ["steak", "quick"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "rosemary butter ribeye": {
      pitch: "Reverse-sear style ribeye with rosemary butter.",
      tags: ["steak"],
      steps: [
        "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
        "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
        "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
        "Serve with the listed sides or slice over bowls/salads while still warm.",
      ],
    },
    "southwest chicken cobb salad": {
      pitch: "Rotisserie-style cobb with corn and black olives optional skip beans.",
      tags: ["chicken", "salad"],
      steps: [
        "Prep salad base: wash and chop lettuce; drain any canned toppings well.",
        "Cook protein (chicken, steak, or bake tenders) with the listed spices until done.",
        "Build bowls or plates with lettuce first, then hot protein, then cheese, tomatoes, and dressing.",
        "Serve right away so warm protein meets cold crunch.",
      ],
    },
    "bbq ranch chopped salad": {
      pitch: "Chopped salad with BBQ chicken and ranch.",
      tags: ["chicken", "salad", "quick"],
      steps: [
        "Prep salad base: wash and chop lettuce; drain any canned toppings well.",
        "Cook protein (chicken, steak, or bake tenders) with the listed spices until done.",
        "Build bowls or plates with lettuce first, then hot protein, then cheese, tomatoes, and dressing.",
        "Serve right away so warm protein meets cold crunch.",
      ],
    },
    "chef salad dinner platter": {
      pitch: "Deli-style chef salad as a full meal.",
      tags: ["chicken", "salad", "quick"],
      steps: [
        "Prep salad base: wash and chop lettuce; drain any canned toppings well.",
        "Cook protein (chicken, steak, or bake tenders) with the listed spices until done.",
        "Build bowls or plates with lettuce first, then hot protein, then cheese, tomatoes, and dressing.",
        "Serve right away so warm protein meets cold crunch.",
      ],
    },
    "greek chicken salad bowls": {
      pitch: "Lemon chicken on Greek salad—feta optional.",
      tags: ["chicken", "salad", "bowls"],
      steps: [
        "Prep salad base: wash and chop lettuce; drain any canned toppings well.",
        "Cook protein (chicken, steak, or bake tenders) with the listed spices until done.",
        "Build bowls or plates with lettuce first, then hot protein, then cheese, tomatoes, and dressing.",
        "Serve right away so warm protein meets cold crunch.",
      ],
    },
    "honey sriracha chicken bowls": {
      pitch: "Sweet heat chicken over rice.",
      tags: ["chicken", "bowls", "asian", "quick"],
      steps: [
        "Cook rice or grains per package; keep warm.",
        "Season and cook protein in a hot pan or on a grill until done; rest and slice if using steak.",
        "Assemble bowls: rice base, protein, salsa or veggies, and any sauce.",
        "Finish with lime, green onion, or cilantro if using.",
      ],
    },
    "loaded chicken baked potato": {
      pitch: "Huge baked potatoes topped with chicken and cheese.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "crispy chicken ranch wraps": {
      pitch: "Crunchy chicken strips in ranch wraps.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "shredded chicken street tacos": {
      pitch: "Slow-simmered shredded chicken tacos.",
      tags: ["chicken", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
    "creamy spinach chicken pasta": {
      pitch: "Creamy spinach sauce with penne—no mushrooms.",
      tags: ["chicken", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Cook protein in a large skillet; add sauce ingredients and simmer.",
        "Toss pasta with sauce, adding pasta water to loosen.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "cheeseburger stuffed peppers": {
      pitch: "Pepper cups filled with cheeseburger mix.",
      tags: ["beef", "quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "slow simmer beef barbacoa tacos": {
      pitch: "Fall-apart beef tacos with consomé dip optional.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
    "crunchy beef skillet tacos": {
      pitch: "Crispy tortilla crunch wrap inspired skillet.",
      tags: ["beef", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
    "cheeseburger soup": {
      pitch: "Burger flavors in a creamy soup—no beans.",
      tags: ["beef", "quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "italian meatball skillet bake": {
      pitch: "Meatballs simmered in marinara with melted cheese.",
      tags: ["beef", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Cook protein in a large skillet; add sauce ingredients and simmer.",
        "Toss pasta with sauce, adding pasta water to loosen.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "honey garlic pork chops": {
      pitch: "Thick chops with sticky honey garlic glaze.",
      tags: ["pork", "quick"],
      steps: [
        "Season pork with listed spices and a little oil.",
        "Sear or roast until internal temp is safe (145°F chops; shoulder pulls higher for shred).",
        "Glaze or simmer with sauce if the recipe calls for it.",
        "Rest a few minutes before slicing or shredding.",
      ],
    },
    "sheet pan sausage potatoes": {
      pitch: "Smoked sausage roast with potatoes and peppers.",
      tags: ["pork", "quick"],
      steps: [
        "Season pork with listed spices and a little oil.",
        "Sear or roast until internal temp is safe (145°F chops; shoulder pulls higher for shred).",
        "Glaze or simmer with sauce if the recipe calls for it.",
        "Rest a few minutes before slicing or shredding.",
      ],
    },
    "honey bbq pulled pork sliders": {
      pitch: "Sweet BBQ pulled pork on slider buns.",
      tags: ["pork", "quick"],
      steps: [
        "Season pork with listed spices and a little oil.",
        "Sear or roast until internal temp is safe (145°F chops; shoulder pulls higher for shred).",
        "Glaze or simmer with sauce if the recipe calls for it.",
        "Rest a few minutes before slicing or shredding.",
      ],
    },
    "carnitas cheese quesadillas": {
      pitch: "Leftover-style carnitas pressed in quesadillas.",
      tags: ["pork", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
    "white queso chicken skillet": {
      pitch: "Creamy queso chicken with peppers.",
      tags: ["chicken", "mexican", "quick"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
    "spinach artichoke chicken bake": {
      pitch: "Spinach artichoke dip turned dinner bake.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "one pot lasagna soup": {
      pitch: "Lasagna flavors in a soup pot.",
      tags: ["beef", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Cook protein in a large skillet; add sauce ingredients and simmer.",
        "Toss pasta with sauce, adding pasta water to loosen.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "taco stuffed bell peppers": {
      pitch: "Taco meat and cheese baked in peppers.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
    "king ranch chicken bake": {
      pitch: "Texas casserole—chicken, cheese, tortillas, creamy sauce.",
      tags: ["chicken", "quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "grilled cheese tomato soup": {
      pitch: "Dunkable grilled cheese with creamy tomato soup.",
      tags: ["quick"],
      steps: [
        "Prep ingredients—slice proteins and vegetables evenly.",
        "Cook protein in a hot oiled pan with listed seasonings.",
        "Add sides, sauce, or cheese in the same pan when possible.",
        "Plate and serve while hot.",
      ],
    },
    "lemon chicken piccata pasta": {
      pitch: "Bright lemon butter chicken over pasta.",
      tags: ["chicken", "pasta"],
      steps: [
        "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
        "Cook protein in a large skillet; add sauce ingredients and simmer.",
        "Toss pasta with sauce, adding pasta water to loosen.",
        "Taste salt and pepper; serve hot.",
      ],
    },
    "beefy mexican rice casserole": {
      pitch: "Cheesy beef and rice bake with salsa.",
      tags: ["beef", "mexican"],
      steps: [
        "Season and cook meat until done; drain extra fat if needed.",
        "Warm tortillas or build rice bases while meat cooks.",
        "Add cheese, salsa, slaw, or queso while everything is hot.",
        "Finish with lime and serve immediately.",
      ],
    },
  };
  const trustedPublisherLinks = {
    "classic taco salad": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/14253/taco-salad-i/" },
    "frozen tender chicken salad": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/sticky-fingers-salad-recipe-8696356" },
    "garlic butter ribeye dinner": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/butter-basted-rib-eye-steak-recipe-8753374" },
    "ny strip + roasted potatoes": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/ny-strip-steak-with-chimichurri-sauce-and-crispy-herbed-potatoes-17930148" },
    "pepper crusted sirloin": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/42247/brandy-flamed-peppercorn-steak/" },
    "balsamic glazed flank steak": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/robin-miller/grilled-flank-steak-with-bacon-balsamic-glaze-recipe-1950680" },
    "chili lime skirt steak bowls": { source: "Serious Eats", sourceUrl: "https://www.seriouseats.com/chili-spiced-skirt-steak-tacos" },
    "teriyaki steak tips + rice": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/23921/beef-teriyaki/" },
    "cast iron steak bites": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/garlic-butter-steak-bites-recipe-11908362" },
    "ranch steak chopped salad": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/steak-house-chopped-salad-3414549" },
    "loaded steak nachos": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/267998/steak-nachos/" },
    "coffee chili rubbed sirloin": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/coffee-rubbed-steak-recipe-8675624" },
    "hawaiian glazed steak cubes": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/teriyaki-kabobs-recipe-2014077" },
    "steak cheddar grits bowls": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/food-network-kitchen/southwestern-skirt-steak-with-cheese-grits-3364914" },
    "herb crust strip steak": { source: "America's Test Kitchen", sourceUrl: "https://www.americastestkitchen.com/recipes/9249-cast-iron-steaks-with-herb-butter" },
    "steak philly rice bowls": { source: "Taste of Home", sourceUrl: "https://www.tasteofhome.com/recipes/pat-s-king-of-steaks-philly-cheesesteak/" },
    "bbq steak street tacos": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/ree-drummond/chili-orange-steak-street-tacos-21508341" },
    "country cube steak gravy": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/30693/country-fried-steak-and-milk-gravy/" },
    "rosemary butter ribeye": { source: "Food & Wine", sourceUrl: "https://www.foodandwine.com/recipes/butter-basted-rib-eye-steaks" },
    "southwest chicken cobb salad": { source: "Epicurious", sourceUrl: "https://www.epicurious.com/recipes/food/views/southwestern-cobb-salad-392449" },
    "bbq ranch chopped salad": { source: "Epicurious", sourceUrl: "https://www.epicurious.com/recipes/food/views/chopped-salad-with-barbecue-ranch-dressing-375293" },
    "chef salad dinner platter": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/kardeas-chefs-salad-11841776" },
    "greek chicken salad bowls": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/tzatziki-chicken-bowls-recipe-11880400" },
    "honey sriracha chicken bowls": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/283022/spicy-sriracha-chicken-stir-fry/" },
    "loaded chicken baked potato": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/fnk/recipes/buffalo-chicken-stuffed-baked-potato-with-lime-sour-cream-and-quick-pickled-celery-11241648" },
    "crispy chicken ranch wraps": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/8630/warm-chicken-ranch-wraps/" },
    "shredded chicken street tacos": { source: "Serious Eats", sourceUrl: "https://www.seriouseats.com/chicken-tinga-tacos-recipe" },
    "creamy spinach chicken pasta": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/food-network-kitchen/cheesy-ditalini-with-chicken-and-spinach-8874988" },
    "cheeseburger stuffed peppers": { source: "TODAY", sourceUrl: "https://www.today.com/recipes/cheeseburger-stuffed-peppers-t288924" },
    "slow simmer beef barbacoa tacos": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/food-network-kitchen/beef-barbacoa-tacos-recipe-2112343" },
    "crunchy beef skillet tacos": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/crispy-fried-ground-beef-tacos-recipe-11781097" },
    "cheeseburger soup": { source: "Taste of Home", sourceUrl: "https://www.tasteofhome.com/recipes/cheeseburger-soup/" },
    "italian meatball skillet bake": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/ree-drummond/skillet-spaghetti-and-meatballs-8348901" },
    "honey garlic pork chops": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/285264/quick-and-easy-honey-garlic-pork-chops/" },
    "sheet pan sausage potatoes": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/272397/sausage-and-vegetable-sheet-pan-dinner/" },
    "honey bbq pulled pork sliders": { source: "Taste of Home", sourceUrl: "https://www.tasteofhome.com/recipes/slow-cooker-hot-honey-barbecue-pulled-pork-sliders/" },
    "carnitas cheese quesadillas": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/roasted-garlic-and-carnitas-quesadillas-recipe-1969143" },
    "white queso chicken skillet": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/261191/one-pan-sour-cream-chicken-enchilada-skillet/" },
    "spinach artichoke chicken bake": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/274192/keto-spinach-artichoke-chicken/" },
    "one pot lasagna soup": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/food-network-kitchen/lasagna-soup-2268968" },
    "taco stuffed bell peppers": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/244862/taco-stuffed-peppers/" },
    "king ranch chicken bake": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/236805/king-ranch-chicken-casserole/" },
    "grilled cheese tomato soup": { source: "Bon Appétit", sourceUrl: "https://www.bonappetit.com/recipe/tomato-grilled-cheese-soup" },
    "lemon chicken piccata pasta": { source: "Food Network", sourceUrl: "https://www.foodnetwork.com/recipes/rachael-ray/chicken-piccata-pasta-toss-recipe2-1913492" },
    "beefy mexican rice casserole": { source: "Allrecipes", sourceUrl: "https://www.allrecipes.com/recipe/279439/mexican-beef-and-rice-casserole/" },
  };
  Object.keys(trustedPublisherLinks).forEach((key) => {
    if (!recipes[key]) return;
    Object.assign(recipes[key], trustedPublisherLinks[key]);
    recipes[key].steps = [];
  });

  Object.assign(window.MEALBOX_SEED.mealCatalog, catalog);
  Object.assign(window.MEALBOX_RECIPES, recipes);
  const alsoSteak = [
    "garlic butter steak bites",
    "chimichurri steak + fries",
    "steak fajitas",
    "philly cheesesteak skillet",
    "steak quesadillas",
    "carne asada tacos + lime rice",
  ];
  alsoSteak.forEach((name) => {
    const meta = window.MEALBOX_RECIPES[name];
    if (meta && meta.tags && !meta.tags.includes("steak")) meta.tags.push("steak");
  });
})();
