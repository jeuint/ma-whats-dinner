/* High-protein extras must match the dish's own primary protein (see app.js buildAutoProteinBoost). */
window.MEALBOX_PROTEIN = {
  "carne asada tacos + lime rice": {
    badge: "HP",
    note: "Add another ½ lb skirt steak for a heavier plate.",
    extras: [{ name: "skirt steak", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "skillet chicken parm": {
    badge: "HP",
    note: "Use 2½ lb chicken breast in the pan.",
    extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "butter chicken + rice": {
    badge: "HP",
    note: "Use 2½ lb chicken thighs.",
    extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "bbq pork chops + mashed potatoes": {
    badge: "HP",
    note: "Add another pound of pork chops.",
    extras: [{ name: "pork chops", qty: 1, unit: "lb" }],
    tags: ["protein"],
  },
  "garlic butter steak bites": {
    badge: "HP",
    note: "Already stacked—add ½ lb more steak only if you need extra.",
    extras: [{ name: "sirloin steak", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "sticky soy-ginger beef + rice": {
    note: "Brown 2 lb ground beef instead of 1½ lb.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "one-pot cheeseburger pasta": {
    note: "Use 1½ lb ground beef in the skillet.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "teriyaki beef tacos + slaw": {
    note: "Use 1½ lb ground beef.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "spaghetti meat sauce": {
    note: "Use 1½ lb ground beef in the sauce.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "creamy pesto chicken pasta": {
    note: "Use 2 lb chicken breast.",
    extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "chipotle beef rigatoni": {
    note: "Use 1½ lb ground beef.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "cheesy italian chicken + wedges": {
    note: "Use 2½ lb chicken on the sheet pan.",
    extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "chicken chow mein": {
    note: "Use 2 lb chicken thighs.",
    extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "sweet-spicy chicken lo mein": {
    note: "Use 2 lb chicken thighs.",
    extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "honey-soy chicken rice bowls": {
    note: "Use 2½ lb chicken thighs.",
    extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "chicken fried rice": {
    note: "Double the chicken—use 3 lb thighs total.",
    extras: [{ name: "chicken thighs", qty: 1, unit: "lb" }],
    tags: ["protein"],
  },
  "buffalo chicken wraps": {
    note: "Use 2 lb chicken breast.",
    extras: [{ name: "chicken breast", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "mango salsa beef tacos": {
    note: "Use 1½ lb ground beef.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "thai basil beef + rice": {
    note: "Use 2 lb ground beef.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "beef burrito bowls": {
    note: "Use 1½ lb ground beef.",
    extras: [{ name: "ground beef", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "sausage ravioli skillet": {
    note: "Use 1½ lb Italian sausage.",
    extras: [{ name: "italian sausage", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "shredded beef tacos": {
    note: "Add ½ lb more skirt steak for shredding.",
    extras: [{ name: "skirt steak", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "beef and broccoli stir fry": {
    note: "Use 2 lb sirloin steak, sliced thin.",
    extras: [{ name: "sirloin steak", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
  "hot honey pepperoni flatbread": {
    note: "Double the pepperoni before baking.",
    extras: [{ name: "pepperoni", qty: 3, unit: "oz" }],
    tags: ["protein"],
  },
  "chili cheese dogs + tots": {
    note: "Serve 10–12 hot dogs instead of 8.",
    extras: [{ name: "hot dogs", qty: 4, unit: "count" }],
    tags: ["protein"],
  },
  "sheet pan bbq chicken legs": {
    badge: "HP",
    note: "Use 4–4½ lb drumsticks on the sheet.",
    extras: [{ name: "chicken drumsticks", qty: 1, unit: "lb" }],
    tags: ["protein"],
  },
  "street corn chicken bowls": {
    badge: "HP",
    note: "Use 2½ lb chicken thighs.",
    extras: [{ name: "chicken thighs", qty: 0.5, unit: "lb" }],
    tags: ["protein"],
  },
};

/* Removed: generic fallback that suggested chicken on beef meals. Auto-matching runs in app.js. */
window.MEALBOX_PROTEIN_FALLBACK = null;