/* Remote food photos only (Pexels CDN) — nothing stored on your PC */
(function () {
  const p = (id) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`;

  /** @type {Record<string, string>} */
  const PHOTOS = {
    "sticky soy-ginger beef + rice": p(1640777),
    "butter chicken + rice": p(2474661),
    "carne asada tacos + lime rice": p(7613558),
    "cheesy italian chicken + wedges": p(1095550),
    "chicken chow mein": p(3023476),
    "one-pot cheeseburger pasta": p(674574),
    "baked ziti + garlic bread": p(1279330),
    "creamy pesto chicken pasta": p(6642387),
    "teriyaki beef tacos + slaw": p(19453402),
    "chipotle beef rigatoni": p(958545),
    "spaghetti meat sauce": p(461198),
    "mango salsa beef tacos": p(19453402),
    "skillet chicken parm": p(461198),
    "chili cheese dogs + tots": p(2673353),
    "honey-soy chicken rice bowls": p(1640777),
    "hot honey pepperoni flatbread": p(1126728),
    "bbq pork chops + mashed potatoes": p(1199957),
    "ziti w/ ricotta": p(1279330),
    "buffalo chicken wraps": p(2481177),
    "thai basil beef + rice": p(769289),
    "sausage ravioli skillet": p(6642387),
    "sweet-spicy chicken lo mein": p(3023476),
    "sheet pan bbq chicken legs": p(20371531),
    "street corn chicken bowls": p(1640777),
    "garlic butter steak bites": p(31224913),
    "carnitas burrito bowls": p(1640777),
    "steak fajitas": p(31224913),
    "beef kofta kebabs": p(1703272),
    "beef stroganoff noodles": p(1437267),
    "chicken supreme beurre blanc": p(1893556),
    "beef shepherd pie": p(3298630),
    "philly cheesesteak skillet": p(29095939),
    "greek lemon chicken + potatoes": p(410648),
    "chicken fajita rice skillet": p(1640777),
    "cajun chicken pasta": p(958545),
    "meatball marinara subs": p(1703272),
    "peanut chicken noodles": p(3023476),
    "loaded beef nachos": p(39798662),
    "penne vodka chicken": p(958545),
    "shawarma chicken rice": p(2338407),
    "cheese manicotti": p(1279330),
    "baked beef chimichangas": p(36904807),
    "chicken fried rice": p(723198),
    "ribeye cap chimichurri butter": p(39022498),
    "lamb loin mint gremolata": p(1482803),
    "chimichurri steak + fries": p(39022498),
    "duck breast cherry gastrique": p(1379656),
    "jalapeno popper chicken": p(410648),
    "chicken tetrazzini": p(1437267),
    "chicken marsala cream": p(1437267),
    "chicken parm sliders": p(1703272),
    "pork tenderloin apple gastrique": p(1199957),
    "crispy duck leg with orange jus": p(1379656),
    "blackened chicken tacos": p(19453402),
    "bbq chicken quesadillas": p(36904807),
    "beef tamale casserole": p(3298630),
    "beef tenderloin bearnaise": p(8753745),
    "baked chicken taquitos": p(19453402),
    "red wine braised short ribs": p(1435899),
    "truffle butter filet": p(29095939),
    "oven chicken tenders + fries": p(20371531),
    "beef burrito bowls": p(1640777),
    "honey garlic pork tenderloin": p(1199957),
    "steak au poivre + pomme puree": p(8753745),
    "chicken guacamole quesadillas": p(36904807),
    "baked chicken cordon bleu": p(410648),
    "orange glazed chicken + rice": p(1095550),
    "baked garlic parmesan wings": p(24182616),
    "simplified beef wellington": p(1893556),
    "pork fried rice": p(723198),
    "herb crust rack of lamb": p(1482803),
    "smoked sausage pepper pasta": p(17346203),
    "korean bbq beef bowls": p(1640777),
    "stuffed bell peppers": p(1435899),
    "mongolian beef + rice": p(769289),
    "creamy tuscan chicken": p(1437267),
    "beef and broccoli stir fry": p(769289),
    "al pastor pork tacos": p(19453402),
    "ground beef bulgogi bowls": p(1640777),
    "chicken bacon ranch bake": p(410648),
    "cheesy beef enchilada skillet": p(36904807),
    "steak quesadillas": p(36904807),
    "stovetop pork carnitas": p(19453402),
    "lasagna roll ups": p(1279330),
    "beef empanada skillet pie": p(3298630),
    "chicken gyro plates": p(1703272),
    "chicken alfredo penne": p(1437267),
  };
  PHOTOS._default = p(1640777);
  window.MEALBOX_PHOTOS = PHOTOS;

  window.mealPhotoUrl = function mealPhotoUrl(key) {
    if (!key) return PHOTOS._default;
    const k = key.toLowerCase();
    if (PHOTOS[k]) return PHOTOS[k];
    for (const [name, url] of Object.entries(PHOTOS)) {
      if (name.startsWith("_")) continue;
      if (k.includes(name) || name.includes(k)) return url;
    }
    return PHOTOS._default;
  };

  const patch = (obj) => {
    if (!obj) return;
    Object.keys(PHOTOS).forEach((name) => {
      if (name.startsWith("_")) return;
      if (obj[name]) obj[name].image = PHOTOS[name];
    });
  };
  patch(window.MEALBOX_SEED && window.MEALBOX_SEED.mealCatalog);
  patch(window.MEALBOX_RICH);
})();
