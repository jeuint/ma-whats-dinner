$photos = @(
  "photo-1555939594-58d7cb561ad1","photo-1565299624946-b28f40a0ca4b","photo-1504674900247-0877df9cc836",
  "photo-1563379926898-05f4575a58d9","photo-1626700051175-6818013e1d4f","photo-1603360946369-dc9bb6258143",
  "photo-1586190848861-99aa4a171e90","photo-1598103442097-8bb7847cc661","photo-1546833999-b9f581a1996d"
)
$rows = @(
  @("cheesy beef enchilada skillet","beef,mexican,quick","Melty enchilada skillet—no rolling required.","ground beef|1.5|lb","enchilada sauce|2|cans","shredded cheese|12|oz","tortillas|12|count","cumin, chili powder, garlic powder, salt, pepper"),
  @("honey garlic pork tenderloin","pork,quick","Sticky glaze on pork—serve with veggies or rice.","pork tenderloin|1.5|lb","broccoli|1|bag","rice|2|cups dry","soy sauce|1|bottle","honey, garlic powder, ginger, pepper"),
  @("chicken fajita rice skillet","chicken,mexican,quick","One-pan fajita chicken and rice.","chicken breast|1.5|lb","bell peppers|4|count","white rice|2|cups dry","lime|2|count","fajita seasoning, cumin, lime juice, salt"),
  @("cajun chicken pasta","chicken,pasta","Creamy Cajun pasta with seared chicken.","chicken thighs|1.5|lb","penne pasta|1|lb","heavy cream|1|pint","bell peppers|2|count","Cajun seasoning, garlic powder, paprika"),
  @("loaded beef nachos","beef,mexican,quick","Sheet-pan nachos for real dinner.","ground beef|1.5|lb","tortilla chips|1|bag","shredded cheese|12|oz","salsa|1|jar","taco seasoning, cumin, garlic powder"),
  @("greek lemon chicken + potatoes","chicken","Roasted lemon chicken and potatoes.","chicken leg quarters|3|lb","potatoes|2|lb","lemon|2|count","olive oil|3|tbsp","oregano, garlic powder, salt, pepper"),
  @("korean bbq beef bowls","beef,asian","Sweet beef over rice with cucumber.","ground beef|1.5|lb","basmati rice|2|cups dry","cucumber|1|each","soy sauce|1|bottle","gochujang, garlic, ginger, sesame oil"),
  @("baked chicken taquitos","chicken,mexican,quick","Crispy rolled tacos from the oven.","shredded chicken|3|lb cooked","corn tortillas|12|count","cheese|8|oz","oil spray|1|can","cumin, chili powder, garlic, lime"),
  @("meatball marinara subs","beef,pasta,quick","Meatball sandwiches with melted mozzarella.","ground beef|1.5|lb","sub rolls|4|count","marinara sauce|1|jar","mozzarella|8|oz","Italian seasoning, garlic powder, salt, pepper"),
  @("philly cheesesteak skillet","beef,quick","Steak, peppers, and provolone in one pan.","sirloin steak|1.5|lb","bell peppers|3|count","provolone|8|oz","garlic powder|1|tbsp","salt, pepper, onion powder"),
  @("orange glazed chicken + rice","chicken,asian","Takeout-style orange chicken at home.","chicken thighs|1.5|lb","basmati rice|2|cups dry","orange juice|1|cup","soy sauce|1|bottle","garlic powder, ginger, cornstarch, pepper flakes"),
  @("chicken alfredo penne","chicken,pasta","Classic Alfredo with sliced chicken.","chicken breast|1.5|lb","penne pasta|1|lb","heavy cream|1|pint","parmesan|6|oz","garlic powder, Italian seasoning, salt, pepper"),
  @("stovetop pork carnitas","pork,mexican","Crispy pork for tacos or bowls.","pork shoulder|3|lb","tortillas|12|count","cilantro|1|bunch","lime|3|count","cumin, oregano, chili powder, garlic, salt"),
  @("bbq chicken quesadillas","chicken,mexican,quick","BBQ chicken and melted cheese.","cooked chicken|3|lb","tortillas|8|count","bbq sauce|1|bottle","cheese|12|oz","garlic powder, smoked paprika"),
  @("steak fajitas","beef,mexican","Sizzling steak strips with peppers.","skirt steak|1.5|lb","bell peppers|4|count","tortillas|8|count","lime|2|count","cumin, chili powder, lime, garlic, salt"),
  @("creamy tuscan chicken","chicken,quick","Sun-dried tomato cream sauce.","chicken breast|1.5|lb","sun-dried tomatoes|1|jar","heavy cream|1|cup","spinach|5|oz","Italian seasoning, garlic powder, basil"),
  @("beef and broccoli stir fry","beef,asian,quick","Takeout stir-fry over rice.","sirloin steak|1.5|lb","broccoli|1|bag","basmati rice|2|cups dry","soy sauce|1|bottle","garlic, ginger, cornstarch, sesame oil"),
  @("chicken guacamole quesadillas","chicken,mexican,quick","Chicken, cheese, and guac quesadillas.","chicken breast|1.5|lb","tortillas|8|count","guacamole|1|tub","cheese|12|oz","cumin, lime juice, salt, pepper"),
  @("jalapeno popper chicken","chicken","Cream cheese and jalapeño stuffed breasts.","chicken breast|1.5|lb","cream cheese|8|oz","jalapenos|4|count","bacon|6|slices","garlic powder, salt, pepper, paprika"),
  @("beef shepherd pie","beef","Beef and veg under mashed potatoes.","ground beef|1.5|lb","potatoes|2|lb","frozen mixed vegetables|12|oz","beef broth|2|cups","Worcestershire, thyme, garlic powder, salt"),
  @("beef stroganoff noodles","beef,pasta","Sour-cream beef over egg noodles.","sirloin or ground beef|1.5|lb","egg noodles|12|oz","sour cream|1|cup","bell peppers|2|count","paprika, garlic powder, salt, pepper"),
  @("baked chicken cordon bleu","chicken","Ham and Swiss baked inside chicken.","chicken breast|1.5|lb","deli ham|8|oz","swiss cheese|8|oz","breadcrumbs|1|cup","salt, pepper, garlic powder, parsley"),
  @("chimichurri steak + fries","beef","Herby sauce on steak with oven fries.","sirloin steak|1.5|lb","potatoes|2|lb","parsley|1|bunch","olive oil|0.25|cup","oregano, garlic, red pepper flakes, vinegar"),
  @("peanut chicken noodles","chicken,asian","Peanut-lime noodles—soy only, no fish sauce.","chicken breast|1.5|lb","stir fry noodles|12|oz","peanut butter|0.5|cup","soy sauce|1|bottle","lime juice, garlic, ginger, honey"),
  @("carnitas burrito bowls","pork,mexican","Crispy pork over rice with toppings.","pork shoulder|2|lb","basmati rice|2|cups dry","salsa|1|jar","sour cream|8|oz","cumin, oregano, chili powder, lime"),
  @("chicken gyro plates","chicken,quick","Seasoned chicken, tzatziki, pita.","chicken thighs|1.5|lb","pita bread|6|count","greek yogurt|16|oz","cucumber|1|each","oregano, garlic powder, lemon juice, dill"),
  @("beef kofta kebabs","beef","Spiced beef skewers—grill or broil.","ground beef|1.5|lb","bell peppers|2|count","pita bread|4|count","tzatziki|8|oz","cumin, coriander, paprika, garlic, salt"),
  @("chicken bacon ranch bake","chicken,quick","Ranch, bacon, cheese bake.","chicken thighs|2|lb","bacon|8|slices","ranch dressing|1|bottle","cheddar|8|oz","garlic powder, pepper, paprika"),
  @("lasagna roll ups","beef,pasta","Individual lasagna rolls—easy portions.","lasagna noodles|12|count","ground beef|1|lb","ricotta|15|oz","marinara|1|jar","Italian seasoning, garlic powder, salt, pepper"),
  @("stuffed bell peppers","beef,quick","Beef and rice stuffed peppers.","ground beef|1.5|lb","bell peppers|6|count","white rice|1|cup dry","marinara|1|jar","Italian seasoning, garlic powder, salt"),
  @("chicken parm sliders","chicken,quick","Slider-sized chicken parm.","chicken breast|1.5|lb","slider buns|8|count","marinara|1|jar","mozzarella|8|oz","Italian seasoning, garlic powder, salt"),
  @("baked beef chimichangas","beef,mexican","Baked crispy burritos.","ground beef|1.5|lb","large tortillas|6|count","shredded cheese|12|oz","salsa|1|jar","taco seasoning, cumin, chili powder"),
  @("mongolian beef + rice","beef,asian","Sweet garlicky beef—fast skillet.","sirloin steak|1.5|lb","basmati rice|2|cups dry","soy sauce|1|bottle","brown sugar|0.25|cup","garlic, ginger, green onion, cornstarch"),
  @("chicken tetrazzini","chicken,pasta","Creamy chicken pasta bake—no mushrooms.","chicken breast|1.5|lb","linguine|12|oz","bell peppers|2|count","heavy cream|1|cup","garlic powder, thyme, salt, pepper"),
  @("pork fried rice","pork,asian,quick","Classic fried rice with pork.","pork chops|1.5|lb","day-old rice|4|cups cooked","eggs|3|count","frozen peas|12|oz","soy sauce, garlic, ginger, sesame oil"),
  @("blackened chicken tacos","chicken,mexican","Bold spice-rubbed chicken tacos.","chicken thighs|1.5|lb","tortillas|8|count","coleslaw mix|1|bag","lime|2|count","blackening or Cajun spice, cumin, garlic"),
  @("beef burrito bowls","beef,mexican","Build-your-own beef bowls.","ground beef|1.5|lb","basmati rice|2|cups dry","salsa|1|jar","shredded cheese|8|oz","taco seasoning, cumin, lime, salt"),
  @("chicken marsala cream","chicken","Marsala cream over chicken—no mushrooms.","chicken breast|1.5|lb","marsala wine|0.5|cup","heavy cream|0.5|cup","bell peppers|1|count","thyme, garlic powder, salt, pepper"),
  @("penne vodka chicken","chicken,pasta","Pink sauce pasta with chicken.","chicken breast|1.5|lb","penne|1|lb","tomato sauce|1|jar","heavy cream|1|cup","garlic, red pepper flakes, Italian seasoning"),
  @("oven chicken tenders + fries","chicken,quick","Baked tenders and fries.","chicken tenders|2|lb","frozen fries|2|lb","breadcrumbs|2|cups","eggs|2|count","salt, pepper, garlic powder, paprika"),
  @("beef tamale casserole","beef,mexican","Tamale filling with cornbread top.","ground beef|1.5|lb","corn muffin mix|2|boxes","enchilada sauce|2|cans","corn|15|oz","cumin, chili powder, garlic powder"),
  @("shawarma chicken rice","chicken,asian","Warm spices, garlic yogurt, rice plates.","chicken thighs|1.5|lb","basmati rice|2|cups dry","greek yogurt|16|oz","tomato|2|count","cumin, paprika, turmeric, garlic"),
  @("al pastor pork tacos","pork,mexican","Pineapple-chili pork tacos.","pork shoulder|2|lb","pineapple|1|can or fresh","tortillas|12|count","cilantro|1|bunch","chili powder, cumin, oregano, garlic"),
  @("baked garlic parmesan wings","chicken,quick","Garlic parm wings from the oven.","chicken wings|3|lb","parmesan|1|cup","butter|4|tbsp","garlic powder|2|tbsp","salt, pepper, Italian seasoning, parsley"),
  @("beef empanada skillet pie","beef,mexican","Empanada flavor under biscuit crust.","ground beef|1.5|lb","refrigerated biscuits|2|tubes","bell peppers|2|count","shredded cheese|8|oz","cumin, paprika, garlic, chili powder"),
  @("cheese manicotti","pasta","Stuffed pasta tubes baked with marinara.","manicotti shells|12|count","ricotta|15|oz","mozzarella|8|oz","marinara|2|jars","Italian seasoning, garlic powder, parsley, salt"),
  @("steak quesadillas","beef,mexican,quick","Steak and cheese quesadillas.","sirloin steak|1|lb","tortillas|6|count","shredded cheese|12|oz","bell peppers|1|count","salt, pepper, garlic powder, lime"),
  @("ground beef bulgogi bowls","beef,asian,quick","Sweet soy ground beef bowls.","ground beef|1.5|lb","basmati rice|2|cups dry","soy sauce|1|bottle","brown sugar|0.25|cup","garlic, ginger, sesame seeds, green onion"),
  @("chicken fried rice","chicken,asian,quick","Egg, peas, and chicken fried rice.","chicken breast|1.5|lb","cooked rice|4|cups","eggs|3|count","frozen peas|12|oz","soy sauce, garlic, ginger, sesame oil"),
  @("smoked sausage pepper pasta","pasta,quick","Sausage and peppers with penne.","smoked sausage|1|lb","penne|1|lb","bell peppers|2|count","marinara|1|jar","Italian seasoning, fennel, garlic powder, pepper flakes")
)

function Get-Steps($tags) {
  if ($tags -match "pasta") {
    return @(
      "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
      "Sear seasoned protein in a large skillet with a little oil.",
      "Add sauces and simmer; toss with pasta, loosening with pasta water.",
      "Taste salt and pepper; serve hot."
    )
  }
  if ($tags -match "mexican") {
    return @(
      "Season and cook meat until done; drain extra fat if needed.",
      "Warm tortillas or layer rice in bowls as the recipe calls for.",
      "Add cheese, salsa, slaw, or sauce while everything is hot.",
      "Finish with lime juice and serve right away."
    )
  }
  if ($tags -match "asian") {
    return @(
      "Cook rice or noodles per package directions.",
      "Stir-fry protein over high heat with garlic and ginger.",
      "Add soy, honey, brown sugar, or peanut sauce until glossy.",
      "Serve over rice or toss noodles; add sesame oil if using."
    )
  }
  if ($tags -match "quick") {
    return @(
      "Prep protein and vegetables—slice everything similar size.",
      "Cook protein in a hot oiled pan with the listed seasonings.",
      "Add sides or sauce in the same pan when possible.",
      "Plate and serve while hot."
    )
  }
  return @(
    "Heat oven to 400–425°F for bakes, or preheat skillet for searing.",
    "Season protein with the listed spices and a little oil.",
    "Cook to safe temperature (165°F chicken; pork fully cooked).",
    "Rest meat a few minutes before slicing; serve with sides."
  )
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("(function () {")
[void]$sb.AppendLine("  const catalog = {")
$ri = 0
foreach ($r in $rows) {
  $key = $r[0]
  $tags = $r[1] -split ","
  $pitch = $r[2]
  $spices = $r[-1]
  $img = "https://images.unsplash.com/$($photos[$ri % $photos.Length])?w=600&q=80"
  $ri++
  [void]$sb.AppendLine("    `"$key`": {")
  [void]$sb.AppendLine("      image: `"$img`",")
  [void]$sb.AppendLine("      seasonings: `"$spices`",")
  [void]$sb.AppendLine("      items: [")
  for ($i = 3; $i -lt $r.Length - 1; $i++) {
    $p = $r[$i] -split "\|"
    [void]$sb.AppendLine("        { name: `"$($p[0])`", qty: $($p[1]), unit: `"$($p[2])`" },")
  }
  [void]$sb.AppendLine("      ],")
  [void]$sb.AppendLine("    },")
}
[void]$sb.AppendLine("  };")
[void]$sb.AppendLine("  const recipes = {")
foreach ($r in $rows) {
  $key = $r[0]
  $tags = $r[1] -split ","
  $pitch = $r[2] -replace '"', '\"'
  $tagJson = ($tags | ForEach-Object { "`"$_`"" }) -join ", "
  $steps = Get-Steps $r[1]
  [void]$sb.AppendLine("    `"$key`": {")
  [void]$sb.AppendLine("      pitch: `"$pitch`",")
  [void]$sb.AppendLine("      tags: [$tagJson],")
  [void]$sb.AppendLine("      steps: [")
  foreach ($s in $steps) {
    $esc = $s -replace '"', '\"'
    [void]$sb.AppendLine("        `"$esc`",")
  }
  [void]$sb.AppendLine("      ],")
  [void]$sb.AppendLine("    },")
}
[void]$sb.AppendLine("  };")
[void]$sb.AppendLine("  Object.assign(window.MEALBOX_SEED.mealCatalog, catalog);")
[void]$sb.AppendLine("  Object.assign(window.MEALBOX_RECIPES, recipes);")
[void]$sb.AppendLine("})();")

$out = Join-Path $PSScriptRoot "recipes-extra.js"
[System.IO.File]::WriteAllText($out, $sb.ToString())
Write-Host "Wrote $($rows.Count) recipes to $out"