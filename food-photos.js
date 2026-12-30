/* Per-dish Unsplash heroes — single source of truth for all tabs */
(function () {
  const q = (id) => `https://images.unsplash.com/${id}?w=600&q=80`;

  /** @type {Record<string, string>} */
  const PHOTOS = {
    // --- January / Sounds good (data-seed) ---
    "sticky soy-ginger beef + rice": q("photo-1512058564366-03c941334870"),
    "butter chicken + rice": q("photo-1601050690597-df0568f70950"),
    "carne asada tacos + lime rice": q("photo-1565299585323-38d6b0865b47"),
    "cheesy italian chicken + wedges": q("photo-1604908177295-5e594d977bc8"),
    "chicken chow mein": q("photo-1617093727343-374698b1b08d"),
    "one-pot cheeseburger pasta": q("photo-1621996346565-e3dbc646d9a9"),
    "baked ziti + garlic bread": q("photo-1574894709920-11b28e7367e3"),
    "creamy pesto chicken pasta": q("photo-1473093290393-86196f1d54a7"),
    "teriyaki beef tacos + slaw": q("photo-1551504734-5ee1c4a1479b"),
    "chipotle beef rigatoni": q("photo-1563379926898-05f4575a48d8"),
    "spaghetti meat sauce": q("photo-1626847037657-e422d6b97595"),
    "mango salsa beef tacos": q("photo-1512058564366-03c941334870"),
    "skillet chicken parm": q("photo-1632778149955-e80f8ceca2e6"),
    "chili cheese dogs + tots": q("photo-1612392062798-450bf192371d"),
    "honey-soy chicken rice bowls": q("photo-1546069941-3f0df091-cbda"),
    "hot honey pepperoni flatbread": q("photo-1513104890138-7c749659a591"),
    "bbq pork chops + mashed potatoes": q("photo-14321343A638182e3eb2c35d0b"),
    "ziti w/ ricotta": q("photo-1574894709920-11b28e7367e3"),
    "buffalo chicken wraps": q("photo-1626700051175-6818013e1d4f"),
    "thai basil beef + rice": q("photo-1604908176997-125f25cc6f3d"),
    "sausage ravioli skillet": q("photo-1587743867766-bef61dc14d06"),
    "sweet-spicy chicken lo mein": q("photo-1617093727343-374698b1b08d"),
    "sheet pan bbq chicken legs": q("photo-1598103442097-8bb7847cc661"),
    "street corn chicken bowls": q("photo-1603360946369-dc9bb6258143"),
    "garlic butter steak bites": q("photo-1546833999-b9f581a1996d"),

    // --- Sounds good extras ---
    "cheesy beef enchilada skillet": q("photo-1618040996339-4c23e6f5b4f2"),
    "honey garlic pork tenderloin": q("photo-1438137074519-56e9c7e9b4b3"),
    "chicken fajita rice skillet": q("photo-1546069941-3f0df091-cbda"),
    "cajun chicken pasta": q("photo-1563379926898-05f4575a58d9"),
    "loaded beef nachos": q("photo-1513456852971-02fac357825b"),
    "greek lemon chicken + potatoes": q("photo-1598103442097-8bb7847cc661"),
    "korean bbq beef bowls": q("photo-1546069941-3f0df091-cbda"),
    "baked chicken taquitos": q("photo-1565299585323-38d6b0865b47"),
    "meatball marinara subs": q("photo-1550317138-100006d396d8"),
    "philly cheesesteak skillet": q("photo-1558030006-450675393462"),
    "orange glazed chicken + rice": q("photo-1604908177295-5e594d977bc8"),
    "chicken alfredo penne": q("photo-1473093290393-86196f1d54a7"),
    "stovetop pork carnitas": q("photo-1555939594-58d7cb561ad1"),
    "bbq chicken quesadillas": q("photo-1618040996339-4c23e6f5b4f2"),
    "steak fajitas": q("photo-1558030006-450675393462"),
    "creamy tuscan chicken": q("photo-1632778149955-e80f8ceca2e6"),
    "beef and broccoli stir fry": q("photo-1604908176997-125f25cc6f3d"),
    "chicken guacamole quesadillas": q("photo-1618040996339-4c23e6f5b4f2"),
    "jalapeno popper chicken": q("photo-1598103442097-8bb7847cc661"),
    "beef shepherd pie": q("photo-1606751459451-5e8743a2b827"),
    "beef stroganoff noodles": q("photo-1588013272098-f9f0c3c9e3ba"),
    "baked chicken cordon bleu": q("photo-1632778149955-e80f8ceca2e6"),
    "chimichurri steak + fries": q("photo-1588168333986-5078d3ae3976"),
    "peanut chicken noodles": q("photo-1617093727343-374698b1b08d"),
    "carnitas burrito bowls": q("photo-1603360946369-dc9bb6258143"),
    "chicken gyro plates": q("photo-1529006554810-b4abc4568a28"),
    "beef kofta kebabs": q("photo-1529006554810-b4abc4568a28"),
    "chicken bacon ranch bake": q("photo-1598103442097-8bb7847cc661"),
    "lasagna roll ups": q("photo-1574894709920-11b28e7367e3"),
    "stuffed bell peppers": q("photo-1574488413259-0b8b2c9ee8e4"),
    "chicken parm sliders": q("photo-1632778149955-e80f8ceca2e6"),
    "baked beef chimichangas": q("photo-1618040996339-4c23e6f5b4f2"),
    "mongolian beef + rice": q("photo-1604908176997-125f25cc6f3d"),
    "chicken tetrazzini": q("photo-1626847037657-e422d6b97595"),
    "pork fried rice": q("photo-1512058564366-03c941334870"),
    "blackened chicken tacos": q("photo-1565299585323-38d6b0865b47"),
    "beef burrito bowls": q("photo-1603360946369-dc9bb6258143"),
    "chicken marsala cream": q("photo-1632778149955-e80f8ceca2e6"),
    "penne vodka chicken": q("photo-1563379926898-05f4575a48d8"),
    "oven chicken tenders + fries": q("photo-1598103442097-8bb7847cc661"),
    "beef tamale casserole": q("photo-1606751459451-5e8743a2b827"),
    "shawarma chicken rice": q("photo-1529006554810-b4abc4568a28"),
    "al pastor pork tacos": q("photo-1565299585323-38d6b0865b47"),
    "baked garlic parmesan wings": q("photo-1608038794225-5796e23d36f7"),
    "beef empanada skillet pie": q("photo-1606751459451-5e8743a2b827"),
    "cheese manicotti": q("photo-1574894709920-11b28e7367e3"),
    "steak quesadillas": q("photo-1618040996339-4c23e6f5b4f2"),
    "ground beef bulgogi bowls": q("photo-1546069941-3f0df091-cbda"),
    "chicken fried rice": q("photo-1512058564366-03c941334870"),
    "smoked sausage pepper pasta": q("photo-1551183053-b91059cb9382"),

    // --- Rich shit ---
    "steak au poivre + pomme puree": q("photo-1558030006-450675393462"),
    "duck breast cherry gastrique": q("photo-1529692236671-f1f6cf9683ba"),
    "beef tenderloin bearnaise": q("photo-1558030006-450675393462"),
    "herb crust rack of lamb": q("photo-1515666677827-999dd852ba76"),
    "red wine braised short ribs": q("photo-1544025162-d76694265947"),
    "chicken supreme beurre blanc": q("photo-1598103442097-8bb7847cc661"),
    "simplified beef wellington": q("photo-1606751459451-5e8743a2b827"),
    "ribeye cap chimichurri butter": q("photo-1588168333986-5078d3ae3976"),
    "crispy duck leg with orange jus": q("photo-1569718212165-3a8278d5f624"),
    "lamb loin mint gremolata": q("photo-1529042410759-befb1204b468"),
    "truffle butter filet": q("photo-1558030006-450675393462"),
    "pork tenderloin apple gastrique": q("photo-1438137074519-56e9c7e9b4b3"),
  };

  PHOTOS._default = q("photo-1414235077428-338989a2e8c0");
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

  const catalog = window.MEALBOX_SEED && window.MEALBOX_SEED.mealCatalog;
  if (catalog) {
    Object.keys(PHOTOS).forEach((name) => {
      if (name.startsWith("_")) return;
      if (catalog[name]) catalog[name].image = PHOTOS[name];
    });
  }

  const rich = window.MEALBOX_RICH;
  if (rich) {
    Object.keys(PHOTOS).forEach((name) => {
      if (name.startsWith("_")) return;
      if (rich[name]) rich[name].image = PHOTOS[name];
    });
  }
})();