# Generates recipes-batch2.js + patches food-photos entries
$photoIds = @(
  2641883, 2233348, 769289, 361184, 36169532, 32906204, 2696067, 35353891, 12916865, 4726114,
  1639562, 1199957, 3318132, 5338620, 3622473, 12844416, 4675366, 725993, 1251198, 842571,
  8166736, 2424936, 1247677, 5737683, 17600213, 5931137, 4106488, 7920177, 10825266, 563663,
  3764646, 17872439, 4943072, 28402582, 3026808, 6544370, 1256875, 1437267, 2233722, 30632960,
  15932423, 2474661, 70442, 1633578
)
$rows = @(
  @("classic taco salad","mexican,salad,quick","Crunchy taco salad—lettuce, beef, cheese, the works.","ground beef|1.5|lb","romaine lettuce|2|heads","shredded cheese|12|oz","tortilla chips|1|bag","salsa|1|jar","sour cream|8|oz","cumin, chili powder, garlic powder, salt, lime"),
  @("frozen tender chicken salad","chicken,salad,quick","Bagged frozen tenders baked crispy on a big dinner salad.","frozen chicken tenders|2|lb","romaine lettuce|2|heads","cherry tomatoes|1|pint","shredded cheese|8|oz","ranch dressing|1|bottle","salt, pepper, smoked paprika, garlic powder"),
  @("garlic butter ribeye dinner","steak,quick","Pan-seared ribeye finished with garlic butter—steakhouse at home.","ribeye steak|2|lb","butter|4|tbsp","garlic|4|cloves","potatoes|2|lb","parsley|1|bunch","salt, pepper, olive oil"),
  @("ny strip + roasted potatoes","steak","Thick strip with crispy oven potatoes.","ny strip steak|1.5|lb","potatoes|2|lb","butter|3|tbsp","garlic powder|1|tbsp","salt, pepper, rosemary, olive oil"),
  @("pepper crusted sirloin","steak","Cracked pepper crust on juicy sirloin.","sirloin steak|1.5|lb","coarse black pepper|2|tbsp","butter|3|tbsp","asparagus or green beans|1|bag","salt, garlic powder, olive oil"),
  @("balsamic glazed flank steak","steak","Sweet-tangy glaze on sliced flank.","flank steak|1.5|lb","balsamic vinegar|0.5|cup","brown sugar|2|tbsp","basmati rice|2|cups dry","salt, pepper, garlic powder, thyme"),
  @("chili lime skirt steak bowls","steak,mexican,bowls","Skirt steak, rice, and lime—bold bowl night.","skirt steak|1.5|lb","basmati rice|2|cups dry","lime|4|count","salsa|1|jar","cumin, chili powder, garlic, salt, cilantro"),
  @("teriyaki steak tips + rice","steak,asian,bowls","Bite-size steak tips in teriyaki glaze.","sirloin or tri-tip|1.5|lb","basmati rice|2|cups dry","teriyaki sauce|1|bottle","broccoli|1|bag","ginger, garlic, sesame oil, green onion"),
  @("cast iron steak bites","steak,quick","Garlic herb steak cubes—fast and indulgent.","sirloin steak|2|lb","butter|4|tbsp","garlic powder|2|tsp","baguette or rolls|4|count","salt, pepper, parsley, olive oil"),
  @("ranch steak chopped salad","steak,salad","Seared steak over chopped romaine and ranch.","sirloin steak|1|lb","romaine lettuce|2|heads","cherry tomatoes|1|pint","ranch dressing|1|bottle","shredded cheese|8|oz","salt, pepper, smoked paprika"),
  @("loaded steak nachos","steak,mexican,quick","Steak strips on cheesy nachos—shareable dinner.","sirloin steak|1|lb","tortilla chips|1|bag","shredded cheese|16|oz","jalapenos|4|count","salsa|1|jar","cumin, chili powder, garlic, salt"),
  @("coffee chili rubbed sirloin","steak","Espresso-chili rub gives deep steak flavor.","sirloin steak|1.5|lb","instant coffee|1|tbsp","chili powder|1|tbsp","butter|3|tbsp","sweet potatoes|2|lb","salt, pepper, garlic powder, cumin"),
  @("hawaiian glazed steak cubes","steak,quick","Pineapple-soy glazed steak over rice.","sirloin steak|1.5|lb","pineapple juice|1|cup","soy sauce|0.25|cup","basmati rice|2|cups dry","brown sugar|2|tbsp","ginger, garlic, pepper flakes"),
  @("steak cheddar grits bowls","steak,bowls","Sliced steak on cheesy grits—comfort bowl.","sirloin steak|1|lb","quick grits|2|cups dry","cheddar|12|oz","butter|4|tbsp","salt, pepper, garlic powder, hot sauce optional"),
  @("herb crust strip steak","steak","Parsley-breadcrumb crust on strip steak.","ny strip|1.5|lb","breadcrumbs|1|cup","parsley|1|bunch","parmesan|4|oz","green beans|1|bag","salt, pepper, garlic powder, olive oil"),
  @("steak philly rice bowls","steak,bowls,quick","Philly flavors over rice instead of a sub.","sirloin steak|1|lb","white rice|2|cups dry","bell peppers|3|count","provolone|8|oz","salt, pepper, garlic powder, Worcestershire"),
  @("bbq steak street tacos","steak,mexican,quick","BBQ-brushed steak in warm tortillas.","flank or skirt|1.5|lb","flour tortillas|12|count","bbq sauce|1|bottle","coleslaw mix|1|bag","salt, pepper, cumin, lime"),
  @("country cube steak gravy","steak,quick","Pan-fried cube steaks with pepper gravy.","cube steak|1.5|lb","beef broth|2|cups","flour|0.25|cup","mashed potatoes|2|lb worth","salt, pepper, garlic powder, paprika"),
  @("rosemary butter ribeye","steak","Reverse-sear style ribeye with rosemary butter.","ribeye|2|lb","butter|4|tbsp","rosemary|2|sprigs","baby potatoes|2|lb","salt, pepper, olive oil, garlic"),
  @("southwest chicken cobb salad","chicken,salad","Rotisserie-style cobb with corn and black olives optional skip beans.","chicken breast|1.5|lb","romaine|2|heads","corn|1|can drained","bacon|6|slices","ranch|1|bottle","salt, pepper, cumin, lime"),
  @("bbq ranch chopped salad","chicken,salad,quick","Chopped salad with BBQ chicken and ranch.","chicken thighs|1.5|lb","romaine|2|heads","bbq sauce|1|bottle","ranch|1|cup","corn|1|can","smoked paprika, garlic, salt"),
  @("chef salad dinner platter","chicken,salad,quick","Deli-style chef salad as a full meal.","deli ham|12|oz","turkey slices|12|oz","hard boiled eggs|4|count","romaine|2|heads","cheddar|8|oz","ranch or Italian|1|bottle","salt, pepper"),
  @("greek chicken salad bowls","chicken,salad,bowls","Lemon chicken on Greek salad—feta optional.","chicken breast|1.5|lb","cucumber|2|count","tomatoes|4|count","feta|8|oz","pita|4|count","oregano, lemon, garlic, salt, olive oil"),
  @("honey sriracha chicken bowls","chicken,bowls,asian,quick","Sweet heat chicken over rice.","chicken thighs|2|lb","rice|2|cups dry","sriracha|2|tbsp","honey|3|tbsp","broccoli|1|bag","soy sauce, garlic, ginger"),
  @("loaded chicken baked potato","chicken,quick","Huge baked potatoes topped with chicken and cheese.","chicken breast|1.5|lb","russet potatoes|4|large","bacon|8|slices","cheddar|12|oz","sour cream|8|oz","salt, pepper, ranch seasoning"),
  @("crispy chicken ranch wraps","chicken,quick","Crunchy chicken strips in ranch wraps.","chicken tenders|2|lb","tortillas|8|count","ranch|1|bottle","lettuce|1|head","shredded cheese|8|oz","paprika, garlic, salt, pepper"),
  @("shredded chicken street tacos","chicken,mexican,quick","Slow-simmered shredded chicken tacos.","chicken thighs|2|lb","tortillas|12|count","salsa|1|jar","lime|4|count","cumin, chili powder, garlic, salt, cilantro"),
  @("creamy spinach chicken pasta","chicken,pasta","Creamy spinach sauce with penne—no mushrooms.","chicken breast|1.5|lb","penne|1|lb","spinach|10|oz","heavy cream|1|cup","parmesan|6|oz","Italian seasoning, garlic, salt, pepper"),
  @("cheeseburger stuffed peppers","beef,quick","Pepper cups filled with cheeseburger mix.","ground beef|1.5|lb","bell peppers|6|count","cheddar|12|oz","ketchup|0.5|cup","salt, pepper, garlic powder, pickle relish"),
  @("slow simmer beef barbacoa tacos","beef,mexican","Fall-apart beef tacos with consomé dip optional.","chuck roast|3|lb","beef broth|2|cups","tortillas|16|count","lime|4|count","cumin, oregano, chili powder, garlic, bay leaf"),
  @("crunchy beef skillet tacos","beef,mexican,quick","Crispy tortilla crunch wrap inspired skillet.","ground beef|1.5|lb","tortillas|8|count","nacho cheese|15|oz","lettuce|1|head","sour cream|8|oz","taco seasoning, cumin, paprika"),
  @("cheeseburger soup","beef,quick","Burger flavors in a creamy soup—no beans.","ground beef|1.5|lb","potatoes|3|count","cheddar|12|oz","beef broth|4|cups","pickles|0.5|cup","salt, pepper, garlic powder, ketchup"),
  @("italian meatball skillet bake","beef,pasta","Meatballs simmered in marinara with melted cheese.","ground beef|1.5|lb","marinara|2|jars","mozzarella|12|oz","penne|12|oz","Italian seasoning, garlic, salt, pepper"),
  @("honey garlic pork chops","pork,quick","Thick chops with sticky honey garlic glaze.","bone-in pork chops|6|count","honey|0.25|cup","soy sauce|0.25|cup","rice|2|cups dry","garlic, ginger, salt, pepper"),
  @("sheet pan sausage potatoes","pork,quick","Smoked sausage roast with potatoes and peppers.","smoked sausage|1.5|lb","potatoes|2|lb","bell peppers|3|count","olive oil|3|tbsp","Italian seasoning, paprika, garlic, salt"),
  @("honey bbq pulled pork sliders","pork,quick","Sweet BBQ pulled pork on slider buns.","pork shoulder|3|lb","bbq sauce|1|bottle","honey|0.25|cup","slider buns|12|count","coleslaw mix|1|bag","paprika, garlic, salt, pepper"),
  @("carnitas cheese quesadillas","pork,mexican","Leftover-style carnitas pressed in quesadillas.","pork shoulder|2|lb","tortillas|8|count","cheese|16|oz","salsa|1|jar","cumin, oregano, chili, garlic, lime"),
  @("white queso chicken skillet","chicken,mexican,quick","Creamy queso chicken with peppers.","chicken breast|1.5|lb","velveeta or melting cheese|16|oz","rotel|1|can","tortilla chips|1|bag","cumin, chili powder, garlic, cilantro"),
  @("spinach artichoke chicken bake","chicken,quick","Spinach artichoke dip turned dinner bake.","chicken breast|1.5|lb","artichoke hearts|14|oz","spinach|10|oz","cream cheese|8|oz","mozzarella|12|oz","garlic, salt, pepper, Italian seasoning"),
  @("one pot lasagna soup","beef,pasta","Lasagna flavors in a soup pot.","ground beef|1|lb","lasagna noodles|12|sheets broken","marinara|1|jar","ricotta|15|oz","mozzarella|8|oz","Italian seasoning, garlic, basil, salt"),
  @("taco stuffed bell peppers","beef,mexican","Taco meat and cheese baked in peppers.","ground beef|1.5|lb","bell peppers|6|count","shredded cheese|12|oz","salsa|1|jar","taco seasoning, cumin, chili, garlic"),
  @("king ranch chicken bake","chicken,quick","Texas casserole—chicken, cheese, tortillas, creamy sauce.","chicken breast|2|lb","tortillas|12|count","cheddar|12|oz","cream of chicken soup|2|cans","rotel|1|can","cumin, chili powder, garlic, salt"),
  @("grilled cheese tomato soup","quick","Dunkable grilled cheese with creamy tomato soup.","bread|1|loaf","american cheese|16|slices","butter|6|tbsp","canned tomatoes|28|oz","heavy cream|0.5|cup","basil, garlic, salt, pepper"),
  @("lemon chicken piccata pasta","chicken,pasta","Bright lemon butter chicken over pasta.","chicken breast|1.5|lb","linguine|12|oz","lemon|3|count","capers|3|tbsp","butter|4|tbsp","parsley, garlic, salt, pepper"),
  @("beefy mexican rice casserole","beef,mexican","Cheesy beef and rice bake with salsa.","ground beef|1.5|lb","white rice|1.5|cups dry","salsa|1|jar","cheddar|12|oz","sour cream|8|oz","taco seasoning, cumin, garlic, cilantro")
)

function Get-Steps($key, $tagStr) {
  if ($key -eq "classic taco salad") {
    return @(
      "Brown ground beef with cumin, chili powder, garlic powder, and salt; drain fat. Stir in a splash of water if dry.",
      "Chop romaine; crush or use whole tortilla chips for the base on large plates or one family platter.",
      "Layer lettuce, hot beef, cheese, salsa, and sour cream. Add more chips on top right before eating so they stay crunchy.",
      "Finish with lime juice over everything; serve immediately."
    )
  }
  if ($key -eq "frozen tender chicken salad") {
    return @(
      "Bake frozen chicken tenders on a sheet pan at 425°F per bag directions until crisp and 165°F inside (flip halfway).",
      "While tenders bake, chop romaine, halve tomatoes, and shred cheese; set out ranch.",
      "Slice hot tenders into strips. Toss lettuce with a little ranch, top with tenders, tomatoes, and cheese.",
      "Drizzle more ranch; add pepper and extra paprika if you want. Eat while tenders are still warm."
    )
  }
  if ($tagStr -match "steak") {
    return @(
      "Pat steak dry; salt generously 30 minutes ahead if you have time (or right before cooking).",
      "Get cast iron or heavy pan ripping hot with a thin coat of oil. Sear steak without moving until a deep crust forms; flip and cook to desired doneness.",
      "Rest steak 5–10 minutes off heat. For slices, cut against the grain.",
      "Serve with the listed sides or slice over bowls/salads while still warm."
    )
  }
  if ($tagStr -match "salad") {
    return @(
      "Prep salad base: wash and chop lettuce; drain any canned toppings well.",
      "Cook protein (chicken, steak, or bake tenders) with the listed spices until done.",
      "Build bowls or plates with lettuce first, then hot protein, then cheese, tomatoes, and dressing.",
      "Serve right away so warm protein meets cold crunch."
    )
  }
  if ($tagStr -match "bowls") {
    return @(
      "Cook rice or grains per package; keep warm.",
      "Season and cook protein in a hot pan or on a grill until done; rest and slice if using steak.",
      "Assemble bowls: rice base, protein, salsa or veggies, and any sauce.",
      "Finish with lime, green onion, or cilantro if using."
    )
  }
  if ($tagStr -match "pasta") {
    return @(
      "Boil pasta in salted water until al dente; reserve 1/2 cup pasta water.",
      "Cook protein in a large skillet; add sauce ingredients and simmer.",
      "Toss pasta with sauce, adding pasta water to loosen.",
      "Taste salt and pepper; serve hot."
    )
  }
  if ($tagStr -match "mexican") {
    return @(
      "Season and cook meat until done; drain extra fat if needed.",
      "Warm tortillas or build rice bases while meat cooks.",
      "Add cheese, salsa, slaw, or queso while everything is hot.",
      "Finish with lime and serve immediately."
    )
  }
  if ($tagStr -match "asian") {
    return @(
      "Cook rice or noodles per package.",
      "Stir-fry protein over high heat with garlic and ginger.",
      "Add sauces until glossy and cooked through.",
      "Serve over rice or tossed with noodles."
    )
  }
  if ($tagStr -match "pork") {
    return @(
      "Season pork with listed spices and a little oil.",
      "Sear or roast until internal temp is safe (145°F chops; shoulder pulls higher for shred).",
      "Glaze or simmer with sauce if the recipe calls for it.",
      "Rest a few minutes before slicing or shredding."
    )
  }
  if ($tagStr -match "quick") {
    return @(
      "Prep ingredients—slice proteins and vegetables evenly.",
      "Cook protein in a hot oiled pan with listed seasonings.",
      "Add sides, sauce, or cheese in the same pan when possible.",
      "Plate and serve while hot."
    )
  }
  return @(
    "Gather ingredients and heat oven or skillet as needed.",
    "Cook protein with listed seasonings until safe temperature.",
    "Prepare sides in parallel to save time.",
    "Taste and adjust salt; serve immediately."
  )
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("(function () {")
[void]$sb.AppendLine("  const catalog = {")
$i = 0
foreach ($r in $rows) {
  $key = $r[0]
  $spices = $r[-1]
  [void]$sb.AppendLine("    `"$key`": {")
  [void]$sb.AppendLine("      image: `"pexels:$($photoIds[$i % $photoIds.Length])`",")
  [void]$sb.AppendLine("      seasonings: `"$spices`",")
  [void]$sb.AppendLine("      items: [")
  for ($j = 3; $j -lt $r.Length - 1; $j++) {
    $p = $r[$j] -split "\|"
    $qty = $p[1]
    if ($qty -notmatch '\.') { $qty = $qty }
    [void]$sb.AppendLine("        { name: `"$($p[0])`", qty: $qty, unit: `"$($p[2])`" },")
  }
  [void]$sb.AppendLine("      ],")
  [void]$sb.AppendLine("    },")
  $i++
}
[void]$sb.AppendLine("  };")
[void]$sb.AppendLine("  const recipes = {")
foreach ($r in $rows) {
  $key = $r[0]
  $tagJson = (($r[1] -split ",") | ForEach-Object { "`"$($_.Trim())`"" }) -join ", "
  $pitch = ($r[2] -replace '"', '\"')
  $steps = Get-Steps $key $r[1]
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

$out = Join-Path $PSScriptRoot "recipes-batch2.js"
[System.IO.File]::WriteAllText($out, $sb.ToString())

$fp = Join-Path $PSScriptRoot "food-photos.js"
$text = [System.IO.File]::ReadAllText($fp)
$insert = ""
$idx = 0
foreach ($r in $rows) {
  $key = $r[0]
  $id = $photoIds[$idx % $photoIds.Length]
  $insert += "    `"$key`": p($id),`r`n"
  $idx++
}
if ($text -match '(\s+"pork tenderloin apple gastrique": p\(11001292\),)') {
  $text = $text -replace '(\s+"pork tenderloin apple gastrique": p\(11001292\),)', "`$1`r`n$insert"
  [System.IO.File]::WriteAllText($fp, $text)
}
Write-Host "Wrote $($rows.Count) recipes to $out and patched food-photos.js"