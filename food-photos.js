/* 87/87 unique Pexels URLs — nothing saved locally */
(function () {
  const p = (id) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`;
  const PHOTOS = {
    "sticky soy-ginger beef + rice": p(17308547),
    "butter chicken + rice": p(9218763),
    "carne asada tacos + lime rice": p(2092507),
    "cheesy italian chicken + wedges": p(29269622),
    "chicken chow mein": p(40263070),
    "one-pot cheeseburger pasta": p(36627082),
    "baked ziti + garlic bread": p(37624303),
    "creamy pesto chicken pasta": p(11504192),
    "teriyaki beef tacos + slaw": p(15434291),
    "chipotle beef rigatoni": p(19193027),
    "spaghetti meat sauce": p(14930763),
    "mango salsa beef tacos": p(37305405),
    "skillet chicken parm": p(17321119),
    "chili cheese dogs + tots": p(8508115),
    "honey-soy chicken rice bowls": p(41520754),
    "hot honey pepperoni flatbread": p(6493562),
    "bbq pork chops + mashed potatoes": p(25524070),
    "ziti w/ ricotta": p(37181182),
    "buffalo chicken wraps": p(14979832),
    "thai basil beef + rice": p(34714656),
    "sausage ravioli skillet": p(20545314),
    "sweet-spicy chicken lo mein": p(5338138),
    "sheet pan bbq chicken legs": p(36997454),
    "street corn chicken bowls": p(9295698),
    "garlic butter steak bites": p(36555146),
    "cheesy beef enchilada skillet": p(18688535),
    "honey garlic pork tenderloin": p(24246113),
    "chicken fajita rice skillet": p(12913636),
    "cajun chicken pasta": p(10966436),
    "loaded beef nachos": p(12557603),
    "greek lemon chicken + potatoes": p(4589138),
    "korean bbq beef bowls": p(5774000),
    "baked chicken taquitos": p(17429144),
    "meatball marinara subs": p(39285890),
    "philly cheesesteak skillet": p(36934956),
    "orange glazed chicken + rice": p(12916862),
    "chicken alfredo penne": p(18367331),
    "stovetop pork carnitas": p(5737377),
    "bbq chicken quesadillas": p(32351725),
    "steak fajitas": p(40135708),
    "creamy tuscan chicken": p(5710149),
    "beef and broccoli stir fry": p(4768953),
    "chicken guacamole quesadillas": p(32351727),
    "jalapeno popper chicken": p(14855140),
    "beef shepherd pie": p(20271268),
    "beef stroganoff noodles": p(28503619),
    "baked chicken cordon bleu": p(1211616),
    "chimichurri steak + fries": p(39836909),
    "peanut chicken noodles": p(12561890),
    "carnitas burrito bowls": p(9258728),
    "chicken gyro plates": p(6941006),
    "beef kofta kebabs": p(6419732),
    "chicken bacon ranch bake": p(5639280),
    "lasagna roll ups": p(19295803),
    "stuffed bell peppers": p(28584242),
    "chicken parm sliders": p(27520509),
    "baked beef chimichangas": p(9213929),
    "mongolian beef + rice": p(5836623),
    "chicken tetrazzini": p(13294541),
    "pork fried rice": p(14226661),
    "blackened chicken tacos": p(36959793),
    "beef burrito bowls": p(4929692),
    "chicken marsala cream": p(5713768),
    "penne vodka chicken": p(40646837),
    "oven chicken tenders + fries": p(14537698),
    "beef tamale casserole": p(39646949),
    "shawarma chicken rice": p(25440678),
    "al pastor pork tacos": p(34289264),
    "baked garlic parmesan wings": p(7788312),
    "beef empanada skillet pie": p(37049926),
    "cheese manicotti": p(20519171),
    "steak quesadillas": p(7613558),
    "ground beef bulgogi bowls": p(28573021),
    "chicken fried rice": p(34668501),
    "smoked sausage pepper pasta": p(28503618),
    "steak au poivre + pomme puree": p(29692611),
    "duck breast cherry gastrique": p(29296209),
    "beef tenderloin bearnaise": p(30748773),
    "herb crust rack of lamb": p(11795618),
    "red wine braised short ribs": p(37794985),
    "chicken supreme beurre blanc": p(18265289),
    "simplified beef wellington": p(37322867),
    "ribeye cap chimichurri butter": p(39836910),
    "crispy duck leg with orange jus": p(29333558),
    "lamb loin mint gremolata": p(36678409),
    "truffle butter filet": p(35420070),
    "pork tenderloin apple gastrique": p(11001292),
  };
  PHOTOS._default = p(0);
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
