/* High-protein tweaks per dinner — extras stack on This week when toggle is on */
window.MEALBOX_PROTEIN = {
  /** Already solid protein — small bump optional */
  "carne asada tacos + lime rice": {
    badge: "HP",
    note: "You’re set on protein—add an extra ½ lb steak if you’re lifting heavy.",
    extras: [{ name: "skirt steak", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "skillet chicken parm": { badge: "HP", note: "Extra ½ lb sliced chicken in the pan.", extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "butter chicken + rice": { badge: "HP", note: "Use 2½ lb thighs instead of 2 lb.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "bbq pork chops + mashed potatoes": { badge: "HP", note: "Add a 3rd lb of chops or a side of 1 lb chicken thighs.", extras: [{ name: "pork chops", qty: 1, unit: "lb" }], tags: ["protein"] },
  "garlic butter steak bites": { badge: "HP", note: "Already stacked—double steak only if you need 2g/lb.", extras: [], tags: ["protein"] },

  "sticky soy-ginger beef + rice": {
    note: "Use 2 lb beef + serve with 2–3 eggs fried on top.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }, { name: "eggs", qty: 6, unit: "count" }],
    tags: ["protein"],
  },
  "one-pot cheeseburger pasta": {
    note: "Brown 1½ lb beef and stir in 1 cup cottage cheese or extra cheddar off heat.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }, { name: "cottage cheese", qty: 2, unit: "cups" }],
    tags: ["protein"],
  },
  "teriyaki beef tacos + slaw": {
    note: "Use 1½ lb beef instead of 1 lb.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "spaghetti meat sauce": {
    note: "Use 1½ lb beef in the sauce.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "baked ziti + garlic bread": {
    note: "Brown 1 lb Italian sausage; fold into the marinara before baking.",
    extras: [{ name: "italian sausage", qty: 1, unit: "lb" }],
    tags: ["protein"],
  },
  "ziti w/ ricotta": {
    note: "Same—add 1 lb cooked sausage or ground beef to the bake.",
    extras: [{ name: "italian sausage", qty: 1, unit: "lb" }],
    tags: ["protein"],
  },
  "creamy pesto chicken pasta": {
    note: "Use 2 lb chicken; stir in ½ cup Greek yogurt with pesto.",
    extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }, { name: "Greek yogurt", qty: 1, unit: "tub" }],
    tags: ["protein"],
  },
  "chipotle beef rigatoni": {
    note: "1½ lb beef + 8 oz extra cheddar mixed in.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "cheesy italian chicken + wedges": {
    note: "2½ lb chicken on the sheet pan.",
    extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "chicken chow mein": { note: "2 lb chicken; top bowls with scrambled eggs.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }, { name: "eggs", qty: 4, unit: "count" }], tags: ["protein"] },
  "sweet-spicy chicken lo mein": { note: "2 lb chicken thighs.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "honey-soy chicken rice bowls": { note: "2½ lb thighs.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "chicken fried rice": { note: "Double chicken; use 6 eggs.", extras: [{ name: "chicken thighs", qty: 1, unit: "lb" }, { name: "eggs", qty: 3, unit: "count" }], tags: ["protein"] },
  "buffalo chicken wraps": { note: "2 lb chicken; extra shredded cheese in wraps.", extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "mango salsa beef tacos": { note: "1½ lb beef.", extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "thai basil beef + rice": { note: "2 lb beef.", extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "beef burrito bowls": { note: "1½ lb beef; skip beans—extra beef.", extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "lemon-garlic chicken + rice": { note: "Use catalog chicken cutlets at 2½ lb.", extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "garlic butter chicken pasta": { note: "2 lb chicken.", extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "chicken gyros + fries": { note: "2 lb thighs; tzatziki is already protein-friendly.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "beef & broccoli stir-fry": { note: "Add ½ lb sliced chicken with the beef.", extras: [{ name: "flank steak", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "coconut curry chicken": { note: "2½ lb thighs.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "sausage ravioli skillet": { note: "1½ lb sausage.", extras: [{ name: "italian sausage", qty: 0.5, unit: "lb" }], tags: ["protein"] },
  "shredded beef tacos": { note: "Extra ½ lb steak.", extras: [{ name: "skirt steak", qty: 0.5, unit: "lb" }], tags: ["protein"] },

  "hot honey pepperoni flatbread": {
    note: "Top with 1 lb cooked chicken breast strips + extra pepperoni.",
    extras: [{ name: "chicken breast", qty: 1, unit: "lb" }, { name: "pepperoni", qty: 3, unit: "oz" }],
    tags: ["protein"],
  },
  "chili cheese dogs + tots": {
    note: "Swap all-beef dogs; add 1 lb browned beef into the chili.",
    extras: [{ name: "ground beef", qty: 1, unit: "lb" }],
    tags: ["protein"],
  },
  "sheet pan bbq chicken legs": { badge: "HP", note: "4–4½ lb drumsticks.", extras: [{ name: "chicken drumsticks", qty: 1, unit: "lb" }], tags: ["protein"] },
  "street corn chicken bowls": { badge: "HP", note: "2½ lb thighs.", extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }], tags: ["protein"] },
};

window.MEALBOX_PROTEIN_FALLBACK = {
  note: "Add 1 lb chicken breast or ½ lb extra ground beef to the recipe.",
  extras: [{ name: "chicken breast", qty: 1, unit: "lb" }],
  tags: ["protein"],
};