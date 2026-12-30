# Builds food-photos.js — remote Pexels URLs only (nothing saved locally)
$pex = @{
  steak_chimichurri = 39022498
  steak_fries = 27643033
  steak_plate = 8753745
  steak_ribeye = 29095939
  steak_board = 31224913
  tacos = 19453402
  tacos_steak = 7613558
  pasta_red = 461198
  pasta_bowl = 1279330
  pasta_pesto = 6642387
  pasta_cream = 1437267
  pasta_meat = 674574
  pasta_tomato = 958545
  pasta_skillet = 17346203
  noodles = 3023476
  curry = 2474661
  chicken_roast = 410648
  chicken_crispy = 1095550
  wings = 24182616
  wings2 = 20371531
  rice_bowl = 1640777
  fried_rice = 723198
  stir_beef = 769289
  nachos = 39798662
  enchilada = 36904807
  wrap = 2481177
  pork = 1199957
  hotdog = 2673353
  pizza = 1126728
  bbq_meat = 1435899
  gyro = 1703272
  shawarma = 2338407
  lamb = 1482803
  duck = 1379656
  gourmet = 1893556
  casserole = 3298630
  peppers = 1435899
  flatbread = 1126728
  sliders = 1703272
  sausage = 3298630
  ravioli = 6642387
  subs = 1703272
  potato = 1126728
  dumpling = 1893556
}

$map = [ordered]@{
  "sticky soy-ginger beef + rice" = "rice_bowl"
  "butter chicken + rice" = "curry"
  "carne asada tacos + lime rice" = "tacos_steak"
  "cheesy italian chicken + wedges" = "chicken_crispy"
  "chicken chow mein" = "noodles"
  "one-pot cheeseburger pasta" = "pasta_meat"
  "baked ziti + garlic bread" = "pasta_bowl"
  "creamy pesto chicken pasta" = "pasta_pesto"
  "teriyaki beef tacos + slaw" = "tacos"
  "chipotle beef rigatoni" = "pasta_tomato"
  "spaghetti meat sauce" = "pasta_red"
  "mango salsa beef tacos" = "tacos"
  "skillet chicken parm" = "pasta_red"
  "chili cheese dogs + tots" = "hotdog"
  "honey-soy chicken rice bowls" = "rice_bowl"
  "hot honey pepperoni flatbread" = "pizza"
  "bbq pork chops + mashed potatoes" = "pork"
  "ziti w/ ricotta" = "pasta_bowl"
  "buffalo chicken wraps" = "wrap"
  "thai basil beef + rice" = "stir_beef"
  "sausage ravioli skillet" = "ravioli"
  "sweet-spicy chicken lo mein" = "noodles"
  "sheet pan bbq chicken legs" = "wings2"
  "street corn chicken bowls" = "rice_bowl"
  "garlic butter steak bites" = "steak_board"
}

# extras + rich — dish-specific where possible
$extras = @{
  "cheesy beef enchilada skillet" = "enchilada"
  "honey garlic pork tenderloin" = "pork"
  "chicken fajita rice skillet" = "rice_bowl"
  "cajun chicken pasta" = "pasta_tomato"
  "loaded beef nachos" = "nachos"
  "greek lemon chicken + potatoes" = "chicken_roast"
  "korean bbq beef bowls" = "rice_bowl"
  "baked chicken taquitos" = "tacos"
  "meatball marinara subs" = "subs"
  "philly cheesesteak skillet" = "steak_ribeye"
  "orange glazed chicken + rice" = "chicken_crispy"
  "chicken alfredo penne" = "pasta_cream"
  "stovetop pork carnitas" = "tacos"
  "bbq chicken quesadillas" = "enchilada"
  "steak fajitas" = "steak_board"
  "creamy tuscan chicken" = "pasta_cream"
  "beef and broccoli stir fry" = "stir_beef"
  "chicken guacamole quesadillas" = "enchilada"
  "jalapeno popper chicken" = "chicken_roast"
  "beef shepherd pie" = "casserole"
  "beef stroganoff noodles" = "pasta_cream"
  "baked chicken cordon bleu" = "chicken_roast"
  "chimichurri steak + fries" = "steak_chimichurri"
  "peanut chicken noodles" = "noodles"
  "carnitas burrito bowls" = "rice_bowl"
  "chicken gyro plates" = "gyro"
  "beef kofta kebabs" = "gyro"
  "chicken bacon ranch bake" = "chicken_roast"
  "lasagna roll ups" = "pasta_bowl"
  "stuffed bell peppers" = "peppers"
  "chicken parm sliders" = "sliders"
  "baked beef chimichangas" = "enchilada"
  "mongolian beef + rice" = "stir_beef"
  "chicken tetrazzini" = "pasta_cream"
  "pork fried rice" = "fried_rice"
  "blackened chicken tacos" = "tacos"
  "beef burrito bowls" = "rice_bowl"
  "chicken marsala cream" = "pasta_cream"
  "penne vodka chicken" = "pasta_tomato"
  "oven chicken tenders + fries" = "wings2"
  "beef tamale casserole" = "casserole"
  "shawarma chicken rice" = "shawarma"
  "al pastor pork tacos" = "tacos"
  "baked garlic parmesan wings" = "wings"
  "beef empanada skillet pie" = "casserole"
  "cheese manicotti" = "pasta_bowl"
  "steak quesadillas" = "enchilada"
  "ground beef bulgogi bowls" = "rice_bowl"
  "chicken fried rice" = "fried_rice"
  "smoked sausage pepper pasta" = "pasta_skillet"
  "steak au poivre + pomme puree" = "steak_plate"
  "duck breast cherry gastrique" = "duck"
  "beef tenderloin bearnaise" = "steak_plate"
  "herb crust rack of lamb" = "lamb"
  "red wine braised short ribs" = "bbq_meat"
  "chicken supreme beurre blanc" = "gourmet"
  "simplified beef wellington" = "gourmet"
  "ribeye cap chimichurri butter" = "steak_chimichurri"
  "crispy duck leg with orange jus" = "duck"
  "lamb loin mint gremolata" = "lamb"
  "truffle butter filet" = "steak_ribeye"
  "pork tenderloin apple gastrique" = "pork"
}

foreach ($k in $extras.Keys) { $map[$k] = $extras[$k] }

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("/* Remote food photos only (Pexels CDN) — nothing stored on your PC */")
[void]$sb.AppendLine("(function () {")
[void]$sb.AppendLine('  const p = (id) =>')
[void]$sb.AppendLine('    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`;')
[void]$sb.AppendLine("")
[void]$sb.AppendLine("  /** @type {Record<string, string>} */")
[void]$sb.AppendLine("  const PHOTOS = {")

foreach ($entry in $map.GetEnumerator()) {
  $id = $pex[$entry.Value]
  if (-not $id) { throw "Missing pex id for $($entry.Value)" }
  [void]$sb.AppendLine("    `"$($entry.Key)`": p($id),")
}

[void]$sb.AppendLine("  };")
[void]$sb.AppendLine('  PHOTOS._default = p(1640777);')
[void]$sb.AppendLine("  window.MEALBOX_PHOTOS = PHOTOS;")
[void]$sb.AppendLine(@"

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
"@)

$out = Join-Path $PSScriptRoot "food-photos.js"
[System.IO.File]::WriteAllText($out, $sb.ToString())
Write-Host "Wrote $out with $($map.Count) dishes"

# verify all URLs
$fail = 0
foreach ($entry in $map.GetEnumerator()) {
  $id = $pex[$entry.Value]
  $u = "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=800&fit=crop"
  try { Invoke-WebRequest -Uri $u -Method Head -UseBasicParsing -TimeoutSec 15 | Out-Null } catch { $fail++; Write-Host "FAIL $($entry.Key) -> $id" }
}
Write-Host "URL verify failures: $fail"