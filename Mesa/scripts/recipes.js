const recipes = [
  {
    id: 1,
    name: "Grilled Chicken Salad",
    ingredients: [
      { item: "Chicken breast", amount: "150g" },
      { item: "Romaine lettuce", amount: "2 cups" },
      { item: "Tomato, diced", amount: "1 medium" },
      { item: "Cucumber, sliced", amount: "1/2 medium" },
      { item: "Olive oil", amount: "1 tbsp" },
      { item: "Lemon juice", amount: "1/2 lemon" }
    ],
    instructions: "Season chicken breast with salt and pepper.\nGrill chicken for 6-7 minutes per side until internal temp reaches 165°F.\nLet chicken rest for 5 minutes, then slice.\nWash and chop lettuce, dice tomato, and slice cucumber.\nCombine vegetables in a bowl.\nTop with sliced chicken.\nDrizzle with olive oil and lemon juice.",
    protein: 32,
    carbs: 8,
    fat: 12,
    calories: 270,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
  },
  {
    id: 2,
    name: "Salmon with Quinoa",
    ingredients: [
      { item: "Salmon fillet", amount: "150g" },
      { item: "Uncooked quinoa", amount: "1/2 cup" },
      { item: "Broccoli florets", amount: "1 cup" },
      { item: "Garlic, minced", amount: "2 cloves" },
      { item: "Olive oil", amount: "1 tbsp" }
    ],
    instructions: "Rinse quinoa and cook in 1 cup water for 15 minutes.\nSteam broccoli for 5 minutes until tender-crisp.\nSeason salmon with salt and pepper.\nHeat olive oil in pan, add minced garlic.\nPan-sear salmon skin-side down for 4 minutes.\nFlip and cook for 3 more minutes.\nPlate quinoa, top with salmon and broccoli.",
    protein: 30,
    carbs: 22,
    fat: 16,
    calories: 352,
    prepTime: 30,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800"
  },
  {
    id: 3,
    name: "Turkey Avocado Wrap",
    ingredients: [
      { item: "Sliced turkey breast", amount: "100g" },
      { item: "Avocado, sliced", amount: "1/2 avocado" },
      { item: "Tomato, sliced", amount: "1 medium" },
      { item: "Lettuce", amount: "1/2 cup" },
      { item: "Whole wheat tortilla", amount: "1 large (10-inch)" }
    ],
    instructions: "Lay tortilla flat on clean surface.\nLayer lettuce in center of tortilla.\nAdd turkey slices on top of lettuce.\nPlace tomato and avocado slices.\nFold in sides and roll tightly.\nCut in half diagonally.\nServe immediately.",
    protein: 28,
    carbs: 32,
    fat: 14,
    calories: 368,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800"
  },
  {
    id: 4,
    name: "Greek Yogurt Parfait",
    ingredients: [
      { item: "Plain Greek yogurt", amount: "200g" },
      { item: "Mixed berries", amount: "1/2 cup" },
      { item: "Granola", amount: "1/4 cup" },
      { item: "Honey", amount: "1 tbsp" }
    ],
    instructions: "Spoon half the yogurt into a glass or bowl.\nAdd half the berries and half the granola.\nLayer remaining yogurt.\nTop with remaining berries and granola.\nDrizzle honey over the top.\nServe immediately or refrigerate.",
    protein: 18,
    carbs: 38,
    fat: 8,
    calories: 290,
    prepTime: 5,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800"
  },
  {
    id: 5,
    name: "Beef Stir Fry with Rice",
    ingredients: [
      { item: "Beef sirloin, thinly sliced", amount: "150g" },
      { item: "Broccoli florets", amount: "1 cup" },
      { item: "Bell pepper, sliced", amount: "1/2 pepper" },
      { item: "Soy sauce", amount: "2 tbsp" },
      { item: "Cooked white rice", amount: "3/4 cup" }
    ],
    instructions: "Cook rice according to package directions.\nHeat wok or large pan over high heat.\nAdd beef and stir-fry for 2-3 minutes.\nRemove beef and set aside.\nAdd vegetables to pan, stir-fry for 3-4 minutes.\nReturn beef to pan, add soy sauce.\nToss everything together for 1 minute.\nServe over rice.",
    protein: 28,
    carbs: 48,
    fat: 12,
    calories: 420,
    prepTime: 25,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800"
  },
  {
    id: 6,
    name: "Classic Omelette",
    ingredients: [
      { item: "Large eggs", amount: "3 eggs" },
      { item: "Milk", amount: "2 tbsp" },
      { item: "Butter", amount: "1 tsp" },
      { item: "Salt", amount: "to taste" },
      { item: "Black pepper", amount: "to taste" }
    ],
    instructions: "Beat eggs, milk, salt and pepper in a bowl.\nMelt butter in non-stick pan over medium heat.\nPour in egg mixture.\nAs eggs begin to set, gently lift edges with spatula.\nWhen mostly set but still slightly runny on top, fold in half.\nSlide onto plate and serve.",
    protein: 18,
    carbs: 2,
    fat: 16,
    calories: 210,
    prepTime: 7,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800"
  },
  {
    id: 7,
    name: "Egg Fried Rice",
    ingredients: [
      { item: "Large eggs", amount: "2 eggs" },
      { item: "Cooked rice (day-old)", amount: "1.5 cups" },
      { item: "Soy sauce", amount: "2 tbsp" },
      { item: "Peas", amount: "1/2 cup" },
      { item: "Carrot, diced", amount: "1 small" },
      { item: "Green onions, chopped", amount: "2 stalks" }
    ],
    instructions: "Beat eggs and scramble in hot wok, set aside.\nAdd a bit of oil to wok.\nAdd diced carrots and peas, stir-fry for 2 minutes.\nAdd rice, breaking up clumps.\nStir-fry for 3-4 minutes.\nAdd soy sauce and scrambled eggs.\nToss everything together, add green onions.\nServe hot.",
    protein: 14,
    carbs: 48,
    fat: 10,
    calories: 360,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800"
  },
  {
    id: 8,
    name: "Tuna Pasta",
    ingredients: [
      { item: "Tuna in water, drained", amount: "1 can (120g)" },
      { item: "Dry pasta", amount: "100g" },
      { item: "Olive oil", amount: "1 tbsp" },
      { item: "Garlic, minced", amount: "2 cloves" },
      { item: "Fresh parsley, chopped", amount: "2 tbsp" }
    ],
    instructions: "Cook pasta according to package directions.\nReserve 1/2 cup pasta water, then drain.\nHeat olive oil in pan, add garlic.\nSauté garlic for 30 seconds until fragrant.\nAdd tuna and break up with fork.\nAdd cooked pasta and some pasta water.\nToss together, add parsley.\nSeason with salt and pepper to taste.",
    protein: 28,
    carbs: 52,
    fat: 12,
    calories: 430,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
  },
  {
    id: 9,
    name: "Avocado Toast",
    ingredients: [
      { item: "Whole grain bread", amount: "2 slices" },
      { item: "Ripe avocado", amount: "1 avocado" },
      { item: "Salt", amount: "pinch" },
      { item: "Black pepper", amount: "pinch" },
      { item: "Lemon juice", amount: "1/2 lemon" }
    ],
    instructions: "Toast bread until golden brown.\nHalve avocado, remove pit, and scoop flesh into bowl.\nMash avocado with fork.\nAdd lemon juice, salt, and pepper.\nMix well.\nSpread avocado mixture on toasted bread.\nAdd extra pepper or red pepper flakes if desired.",
    protein: 6,
    carbs: 28,
    fat: 15,
    calories: 280,
    prepTime: 5,
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800"
  },
  {
    id: 10,
    name: "Protein Pancakes",
    ingredients: [
      { item: "Large eggs", amount: "2 eggs" },
      { item: "Ripe banana", amount: "1 banana" },
      { item: "Rolled oats", amount: "1/4 cup" },
      { item: "Vanilla protein powder", amount: "1 scoop (30g)" }
    ],
    instructions: "Blend all ingredients until smooth.\nHeat non-stick pan over medium heat.\nPour batter to make 4-5 small pancakes.\nCook for 2-3 minutes until bubbles form.\nFlip and cook for another 2 minutes.\nStack and serve with berries or syrup.",
    protein: 24,
    carbs: 35,
    fat: 8,
    calories: 320,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800"
  },
  {
    id: 11,
    name: "Veggie Omelette",
    ingredients: [
      { item: "Large eggs", amount: "3 eggs" },
      { item: "Bell pepper, diced", amount: "1/4 pepper" },
      { item: "Onion, diced", amount: "1/4 onion" },
      { item: "Spinach", amount: "1/2 cup" },
      { item: "Shredded cheese", amount: "30g" }
    ],
    instructions: "Beat eggs in a bowl.\nHeat non-stick pan over medium heat.\nSauté onion and pepper for 2 minutes.\nAdd spinach and cook until wilted.\nPour eggs over vegetables.\nWhen eggs set, sprinkle cheese on half.\nFold over and serve.",
    protein: 20,
    carbs: 6,
    fat: 15,
    calories: 240,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?w=800"
  },
  {
    id: 12,
    name: "Chicken Burrito Bowl",
    ingredients: [
      { item: "Grilled chicken, diced", amount: "150g" },
      { item: "Cooked brown rice", amount: "3/4 cup" },
      { item: "Black beans", amount: "1/2 cup" },
      { item: "Corn", amount: "1/4 cup" },
      { item: "Salsa", amount: "2 tbsp" },
      { item: "Lettuce", amount: "1/2 cup" }
    ],
    instructions: "Cook rice according to package.\nGrill and dice chicken.\nHeat black beans and corn.\nPlace rice in bowl.\nTop with chicken, beans, corn, and lettuce.\nAdd salsa on top.\nMix together when ready to eat.",
    protein: 32,
    carbs: 50,
    fat: 12,
    calories: 460,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800"
  },
  {
    id: 13,
    name: "Spaghetti Bolognese",
    ingredients: [
      { item: "Ground beef", amount: "150g" },
      { item: "Tomato sauce", amount: "1 cup" },
      { item: "Spaghetti", amount: "100g" },
      { item: "Garlic, minced", amount: "2 cloves" },
      { item: "Onion, diced", amount: "1/4 onion" }
    ],
    instructions: "Cook spaghetti according to package.\nBrown ground beef in pan.\nAdd onion and garlic, cook for 2 minutes.\nAdd tomato sauce and simmer for 10 minutes.\nSeason with salt, pepper, and herbs.\nDrain pasta and plate.\nTop with bolognese sauce.",
    protein: 30,
    carbs: 55,
    fat: 15,
    calories: 520,
    prepTime: 30,
    image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=800"
  },
  {
    id: 14,
    name: "Caesar Chicken Wrap",
    ingredients: [
      { item: "Grilled chicken strips", amount: "120g" },
      { item: "Romaine lettuce", amount: "1 cup" },
      { item: "Caesar dressing", amount: "2 tbsp" },
      { item: "Whole wheat tortilla", amount: "1 tortilla" },
      { item: "Parmesan cheese", amount: "2 tbsp" }
    ],
    instructions: "Lay tortilla flat.\nSpread Caesar dressing in center.\nAdd lettuce and chicken.\nSprinkle with parmesan.\nFold sides in and roll tightly.\nCut diagonally and serve.",
    protein: 26,
    carbs: 34,
    fat: 14,
    calories: 390,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800"
  },
  {
    id: 15,
    name: "Egg & Tuna Salad",
    ingredients: [
      { item: "Hard-boiled eggs, chopped", amount: "2 eggs" },
      { item: "Tuna in water", amount: "1 can (120g)" },
      { item: "Mayonnaise", amount: "1 tbsp" },
      { item: "Mixed lettuce", amount: "2 cups" },
      { item: "Dill pickles, chopped", amount: "2 pickles" }
    ],
    instructions: "Boil eggs for 10 minutes, cool and peel.\nChop eggs and mix with tuna.\nAdd mayonnaise and pickles.\nMix well and season to taste.\nServe over lettuce.",
    protein: 32,
    carbs: 3,
    fat: 20,
    calories: 330,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
  },
  {
    id: 16,
    name: "Greek Chicken Bowl",
    ingredients: [
      { item: "Grilled chicken", amount: "150g" },
      { item: "Cooked white rice", amount: "3/4 cup" },
      { item: "Tomato, diced", amount: "1 tomato" },
      { item: "Cucumber, diced", amount: "1/2 cucumber" },
      { item: "Greek yogurt", amount: "3 tbsp" }
    ],
    instructions: "Cook rice according to package.\nGrill and slice chicken.\nDice tomato and cucumber.\nPlace rice in bowl.\nTop with chicken and vegetables.\nDollop yogurt on top.\nSeason with herbs and lemon.",
    protein: 34,
    carbs: 44,
    fat: 10,
    calories: 430,
    prepTime: 22,
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800"
  },
  {
    id: 17,
    name: "Berry Smoothie Bowl",
    ingredients: [
      { item: "Mixed berries (frozen)", amount: "1 cup" },
      { item: "Banana", amount: "1 banana" },
      { item: "Greek yogurt", amount: "150g" },
      { item: "Granola", amount: "1/4 cup" }
    ],
    instructions: "Blend berries, banana, and yogurt until smooth.\nPour into bowl.\nTop with granola.\nAdd fresh berries if desired.\nServe immediately.",
    protein: 12,
    carbs: 45,
    fat: 8,
    calories: 310,
    prepTime: 5,
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800"
  },
  {
    id: 18,
    name: "Beef & Sweet Potato Bowl",
    ingredients: [
      { item: "Ground beef", amount: "150g" },
      { item: "Sweet potato", amount: "1 medium (200g)" },
      { item: "Spinach", amount: "1 cup" },
      { item: "Garlic, minced", amount: "2 cloves" }
    ],
    instructions: "Dice sweet potato and roast at 400°F for 25 minutes.\nBrown ground beef in pan.\nAdd garlic and cook 1 minute.\nAdd spinach and wilt.\nCombine beef mixture with sweet potato.\nSeason and serve.",
    protein: 28,
    carbs: 40,
    fat: 14,
    calories: 430,
    prepTime: 25,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
  },
  {
    id: 19,
    name: "Tofu Stir Fry",
    ingredients: [
      { item: "Firm tofu, cubed", amount: "200g" },
      { item: "Broccoli florets", amount: "1 cup" },
      { item: "Bell pepper, sliced", amount: "1 pepper" },
      { item: "Soy sauce", amount: "2 tbsp" },
      { item: "Garlic, minced", amount: "2 cloves" }
    ],
    instructions: "Press tofu to remove excess water, cube.\nHeat wok over high heat.\nStir-fry tofu until golden, 5 minutes.\nRemove tofu and set aside.\nStir-fry vegetables with garlic for 3 minutes.\nReturn tofu, add soy sauce.\nToss and serve over rice.",
    protein: 20,
    carbs: 22,
    fat: 10,
    calories: 290,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1546069901-eacef0df6022?w=800"
  },
  {
    id: 20,
    name: "Scrambled Eggs & Toast",
    ingredients: [
      { item: "Large eggs", amount: "3 eggs" },
      { item: "Butter", amount: "1 tsp" },
      { item: "Whole wheat bread", amount: "2 slices" },
      { item: "Salt", amount: "to taste" }
    ],
    instructions: "Beat eggs with salt.\nToast bread.\nMelt butter in pan over medium heat.\nAdd eggs and stir gently.\nCook until soft curds form.\nServe with toast.",
    protein: 18,
    carbs: 18,
    fat: 14,
    calories: 260,
    prepTime: 6,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800"
  },
  {
    id: 21,
    name: "Chicken Pita Pocket",
    ingredients: [
      { item: "Grilled chicken, sliced", amount: "120g" },
      { item: "Pita bread", amount: "1 pita" },
      { item: "Lettuce", amount: "1/2 cup" },
      { item: "Tomato, diced", amount: "1 tomato" },
      { item: "Tahini sauce", amount: "2 tbsp" }
    ],
    instructions: "Warm pita bread slightly.\nCut pita in half to create pockets.\nSpread tahini inside each pocket.\nAdd lettuce, tomato, and chicken.\nServe immediately.",
    protein: 30,
    carbs: 36,
    fat: 10,
    calories: 390,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800"
  },
  {
    id: 22,
    name: "Salmon Rice Bowl",
    ingredients: [
      { item: "Salmon fillet", amount: "150g" },
      { item: "Cooked rice", amount: "3/4 cup" },
      { item: "Soy sauce", amount: "1 tbsp" },
      { item: "Cucumber, sliced", amount: "1/2 cucumber" },
      { item: "Sesame seeds", amount: "1 tsp" }
    ],
    instructions: "Cook rice according to package.\nSeason salmon with salt and pepper.\nPan-sear or bake salmon until cooked through.\nPlace rice in bowl.\nTop with salmon and cucumber slices.\nDrizzle with soy sauce.\nSprinkle with sesame seeds.",
    protein: 34,
    carbs: 40,
    fat: 16,
    calories: 480,
    prepTime: 18,
    image: "https://images.unsplash.com/photo-1546069901-eacef0df6022?w=800"
  },
  {
    id: 23,
    name: "Egg Salad Sandwich",
    ingredients: [
      { item: "Hard-boiled eggs", amount: "3 eggs" },
      { item: "Mayonnaise", amount: "2 tbsp" },
      { item: "Mustard", amount: "1 tsp" },
      { item: "Bread", amount: "2 slices" },
      { item: "Lettuce leaves", amount: "2 leaves" }
    ],
    instructions: "Boil eggs for 10 minutes, cool and peel.\nChop eggs finely.\nMix with mayonnaise and mustard.\nSeason with salt and pepper.\nSpread on bread.\nAdd lettuce leaves.\nTop with second slice of bread.",
    protein: 16,
    carbs: 28,
    fat: 18,
    calories: 350,
    prepTime: 8,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800"
  },
  {
    id: 24,
    name: "Veggie Pasta",
    ingredients: [
      { item: "Pasta", amount: "100g" },
      { item: "Zucchini, sliced", amount: "1 zucchini" },
      { item: "Tomato, diced", amount: "1 tomato" },
      { item: "Olive oil", amount: "1 tbsp" },
      { item: "Garlic", amount: "2 cloves" }
    ],
    instructions: "Cook pasta according to package.\nHeat olive oil in pan.\nSauté garlic for 30 seconds.\nAdd zucchini and cook for 3 minutes.\nAdd tomatoes and cook for 2 minutes.\nToss with drained pasta.\nSeason and serve.",
    protein: 12,
    carbs: 52,
    fat: 10,
    calories: 380,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
  },
  {
    id: 25,
    name: "Chicken Egg Stir Fry",
    ingredients: [
      { item: "Chicken, diced", amount: "120g" },
      { item: "Eggs", amount: "2 eggs" },
      { item: "Rice", amount: "3/4 cup" },
      { item: "Carrot, diced", amount: "1 carrot" },
      { item: "Soy sauce", amount: "2 tbsp" }
    ],
    instructions: "Cook rice according to package.\nScramble eggs in hot wok, set aside.\nStir-fry chicken until cooked through.\nAdd diced carrots and cook for 2 minutes.\nAdd cooked rice and break up clumps.\nAdd scrambled eggs and soy sauce.\nToss everything together.\nServe hot.",
    protein: 36,
    carbs: 42,
    fat: 12,
    calories: 440,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800"
  },
  {
    id: 26,
    name: "Shrimp Tacos",
    ingredients: [
      { item: "Shrimp", amount: "200g" },
      { item: "Small corn tortillas", amount: "4 tortillas" },
      { item: "Cabbage, shredded", amount: "1 cup" },
      { item: "Lime", amount: "1 lime" },
      { item: "Salsa", amount: "1/4 cup" }
    ],
    instructions: "Season and cook shrimp until pink.\nWarm tortillas.\nShred cabbage finely.\nAssemble tacos with shrimp and cabbage.\nTop with salsa.\nSqueeze lime juice over.\nServe immediately.",
    protein: 22,
    carbs: 24,
    fat: 8,
    calories: 300,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800"
  },
  {
    id: 27,
    name: "Lentil Dahl",
    ingredients: [
      { item: "Red lentils", amount: "1 cup" },
      { item: "Curry powder", amount: "1 tbsp" },
      { item: "Tomato, diced", amount: "1 tomato" },
      { item: "Onion, diced", amount: "1 onion" },
      { item: "Garlic", amount: "2 cloves" }
    ],
    instructions: "Rinse lentils thoroughly.\nSauté onion and garlic until soft.\nAdd curry powder and cook for 1 minute.\nAdd lentils, tomato, and water.\nSimmer for 25-30 minutes until lentils are soft.\nSeason with salt.\nServe with rice or naan.",
    protein: 18,
    carbs: 36,
    fat: 6,
    calories: 300,
    prepTime: 35,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800"
  },
  {
    id: 28,
    name: "Classic Burger",
    ingredients: [
      { item: "Beef patty", amount: "150g" },
      { item: "Burger bun", amount: "1 bun" },
      { item: "Lettuce", amount: "2 leaves" },
      { item: "Tomato slice", amount: "1 slice" },
      { item: "Cheese slice", amount: "1 slice" }
    ],
    instructions: "Season beef patty with salt and pepper.\nGrill or pan-fry patty to desired doneness.\nToast burger bun lightly.\nPlace lettuce on bottom bun.\nAdd cooked patty.\nTop with cheese, tomato.\nAdd top bun and serve.",
    protein: 28,
    carbs: 34,
    fat: 22,
    calories: 580,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
  },
  {
    id: 29,
    name: "Caprese Salad",
    ingredients: [
      { item: "Fresh mozzarella", amount: "150g" },
      { item: "Tomatoes", amount: "2 tomatoes" },
      { item: "Fresh basil leaves", amount: "10 leaves" },
      { item: "Olive oil", amount: "2 tbsp" },
      { item: "Balsamic vinegar", amount: "1 tbsp" }
    ],
    instructions: "Slice mozzarella and tomatoes into rounds.\nArrange alternating slices on a plate.\nTuck basil leaves between slices.\nDrizzle with olive oil and balsamic vinegar.\nSeason with salt and pepper.\nServe immediately.",
    protein: 12,
    carbs: 6,
    fat: 14,
    calories: 200,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800"
  },
  {
    id: 30,
    name: "Mushroom Risotto",
    ingredients: [
      { item: "Arborio rice", amount: "1 cup" },
      { item: "Mushrooms", amount: "200g" },
      { item: "Parmesan", amount: "50g" },
      { item: "Onion", amount: "1 onion" },
      { item: "White wine", amount: "1/4 cup" }
    ],
    instructions: "Sauté onion until soft.\nAdd mushrooms and cook until golden.\nAdd rice and stir to coat.\nAdd wine and let it absorb.\nGradually add warm broth, stirring constantly.\nCook for 18-20 minutes until rice is creamy.\nStir in parmesan.\nServe immediately.",
    protein: 10,
    carbs: 60,
    fat: 14,
    calories: 460,
    prepTime: 35,
    image: "https://images.unsplash.com/photo-1476124369491-f61c20c8a4a6?w=800"
  },
  {
    id: 31,
    name: "Pesto Chicken Pasta",
    ingredients: [
      { item: "Chicken", amount: "150g" },
      { item: "Pasta", amount: "100g" },
      { item: "Pesto", amount: "3 tbsp" },
      { item: "Parmesan", amount: "30g" },
      { item: "Olive oil", amount: "1 tbsp" }
    ],
    instructions: "Cook pasta according to package.\nCook chicken until done, slice.\nDrain pasta and return to pot.\nAdd pesto and olive oil, toss.\nAdd chicken and parmesan.\nMix well.\nServe immediately.",
    protein: 34,
    carbs: 50,
    fat: 18,
    calories: 560,
    prepTime: 25,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
  },
  {
    id: 32,
    name: "Black Bean Burrito",
    ingredients: [
      { item: "Black beans", amount: "1 cup" },
      { item: "Rice", amount: "1/2 cup" },
      { item: "Large tortilla", amount: "1 tortilla" },
      { item: "Salsa", amount: "1/4 cup" },
      { item: "Avocado", amount: "1/2 avocado" }
    ],
    instructions: "Cook rice according to package.\nHeat black beans.\nWarm tortilla.\nLayer rice and beans in center.\nAdd sliced avocado and salsa.\nFold in sides and roll tightly.\nServe immediately.",
    protein: 14,
    carbs: 60,
    fat: 12,
    calories: 420,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800"
  },
  {
    id: 33,
    name: "Soba Noodle Salad",
    ingredients: [
      { item: "Soba noodles", amount: "100g" },
      { item: "Cucumber", amount: "1 cucumber" },
      { item: "Carrot", amount: "1 carrot" },
      { item: "Sesame oil", amount: "1 tbsp" },
      { item: "Soy sauce", amount: "2 tbsp" }
    ],
    instructions: "Cook soba noodles according to package.\nJulienne cucumber and carrot.\nDrain and rinse noodles with cold water.\nCombine noodles with vegetables.\nDrizzle with sesame oil and soy sauce.\nToss well.\nServe chilled or at room temperature.",
    protein: 10,
    carbs: 48,
    fat: 8,
    calories: 340,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800"
  },
  {
    id: 34,
    name: "Chickpea Salad Sandwich",
    ingredients: [
      { item: "Chickpeas", amount: "1 can" },
      { item: "Mayonnaise", amount: "2 tbsp" },
      { item: "Celery stalk", amount: "1 stalk" },
      { item: "Bread", amount: "2 slices" },
      { item: "Lettuce", amount: "2 leaves" }
    ],
    instructions: "Drain and mash chickpeas with fork.\nChop celery finely.\nMix chickpeas, celery, and mayo.\nSeason with salt and pepper.\nSpread on bread.\nAdd lettuce.\nTop with second slice.",
    protein: 14,
    carbs: 30,
    fat: 12,
    calories: 320,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800"
  },
  {
    id: 35,
    name: "Shrimp & Veggie Stir Fry",
    ingredients: [
      { item: "Shrimp", amount: "200g" },
      { item: "Broccoli", amount: "1 cup" },
      { item: "Bell pepper", amount: "1 pepper" },
      { item: "Soy sauce", amount: "2 tbsp" },
      { item: "Ginger", amount: "1 tsp" }
    ],
    instructions: "Heat wok over high heat.\nStir-fry shrimp until pink, remove.\nAdd broccoli and pepper, stir-fry 3 minutes.\nAdd ginger and cook 30 seconds.\nReturn shrimp to wok.\nAdd soy sauce and toss.\nServe over rice.",
    protein: 26,
    carbs: 28,
    fat: 8,
    calories: 320,
    prepTime: 15,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800"
  },
  {
    id: 36,
    name: "Quinoa & Black Beans",
    ingredients: [
      { item: "Quinoa", amount: "1/2 cup" },
      { item: "Black beans", amount: "1 cup" },
      { item: "Corn", amount: "1/2 cup" },
      { item: "Lime", amount: "1 lime" },
      { item: "Fresh cilantro", amount: "1/4 cup" }
    ],
    instructions: "Cook quinoa according to package.\nHeat black beans and corn.\nCombine quinoa, beans, and corn in bowl.\nSqueeze lime juice over.\nChop and add cilantro.\nSeason with salt and pepper.\nServe warm or cold.",
    protein: 12,
    carbs: 44,
    fat: 8,
    calories: 320,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
  },
  {
    id: 37,
    name: "Miso Soup with Tofu",
    ingredients: [
      { item: "Miso paste", amount: "3 tbsp" },
      { item: "Tofu", amount: "100g" },
      { item: "Scallions", amount: "2 scallions" },
      { item: "Wakame", amount: "1 tbsp" },
      { item: "Soy sauce", amount: "1 tsp" }
    ],
    instructions: "Bring 2 cups water to boil.\nCube tofu and chop scallions.\nReduce heat and add wakame.\nDissolve miso paste in small amount of hot water.\nAdd miso mixture to pot.\nAdd tofu and soy sauce.\nSimmer 2 minutes (don't boil).\nGarnish with scallions and serve.",
    protein: 10,
    carbs: 8,
    fat: 6,
    calories: 120,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800"
  },
  {
    id: 38,
    name: "Korean Beef Bowl",
    ingredients: [
      { item: "Ground beef", amount: "150g" },
      { item: "Rice", amount: "3/4 cup" },
      { item: "Soy sauce", amount: "3 tbsp" },
      { item: "Garlic", amount: "2 cloves" },
      { item: "Sesame oil", amount: "1 tsp" }
    ],
    instructions: "Cook rice according to package.\nBrown ground beef with minced garlic.\nAdd soy sauce and sesame oil.\nCook for 2-3 minutes.\nPlace rice in bowl.\nTop with beef mixture.\nGarnish with sesame seeds if desired.",
    protein: 28,
    carbs: 50,
    fat: 18,
    calories: 540,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800"
  },
  {
    id: 39,
    name: "Breakfast Burrito",
    ingredients: [
      { item: "Eggs", amount: "2 eggs" },
      { item: "Tortilla", amount: "1 tortilla" },
      { item: "Cheese", amount: "30g" },
      { item: "Small potato", amount: "1 potato" },
      { item: "Salsa", amount: "2 tbsp" }
    ],
    instructions: "Dice and cook potato until crispy.\nScramble eggs.\nWarm tortilla.\nLayer eggs, potato, and cheese in center.\nTop with salsa.\nFold in sides and roll tightly.\nServe immediately.",
    protein: 20,
    carbs: 40,
    fat: 18,
    calories: 450,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800"
  },
  {
    id: 40,
    name: "Prawn Linguine",
    ingredients: [
      { item: "Prawns", amount: "200g" },
      { item: "Linguine", amount: "150g" },
      { item: "Garlic", amount: "3 cloves" },
      { item: "Cherry tomatoes", amount: "200g" },
      { item: "Olive oil", amount: "2 tbsp" }
    ],
    instructions: "Cook linguine according to package.\nHeat olive oil and sauté garlic.\nAdd prawns and cook until pink.\nAdd halved cherry tomatoes.\nToss with drained pasta.\nSeason with salt and pepper.\nServe immediately.",
    protein: 30,
    carbs: 60,
    fat: 14,
    calories: 560,
    prepTime: 25,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
  },
  {
    id: 41,
    name: "Paneer Tikka Bowl",
    ingredients: [
      { item: "Paneer", amount: "200g" },
      { item: "Yogurt", amount: "150g" },
      { item: "Tikka spices", amount: "2 tbsp" },
      { item: "Bell pepper", amount: "1 pepper" },
      { item: "Onion", amount: "1 onion" }
    ],
    instructions: "Cut paneer into cubes.\nMix yogurt with tikka spices.\nMarinate paneer for 15 minutes.\nCut peppers and onion into chunks.\nThread onto skewers alternating with paneer.\nGrill or bake until charred.\nServe over rice.",
    protein: 22,
    carbs: 18,
    fat: 20,
    calories: 360,
    prepTime: 30,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800"
  },
  {
    id: 42,
    name: "French Toast",
    ingredients: [
      { item: "Bread", amount: "2 slices" },
      { item: "Eggs", amount: "2 eggs" },
      { item: "Milk", amount: "1/4 cup" },
      { item: "Cinnamon", amount: "1 tsp" },
      { item: "Honey", amount: "1 tbsp" }
    ],
    instructions: "Beat eggs, milk, and cinnamon together.\nDip bread slices in mixture.\nHeat pan over medium heat.\nCook bread 2-3 minutes per side until golden.\nDrizzle with honey.\nServe immediately.",
    protein: 12,
    carbs: 40,
    fat: 10,
    calories: 360,
    prepTime: 10,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800"
  },
  {
    id: 43,
    name: "Teriyaki Salmon",
    ingredients: [
      { item: "Salmon", amount: "150g" },
      { item: "Teriyaki sauce", amount: "3 tbsp" },
      { item: "Rice", amount: "3/4 cup" },
      { item: "Broccoli", amount: "1 cup" }
    ],
    instructions: "Cook rice according to package.\nSteam broccoli until tender.\nMarinate salmon in teriyaki for 10 minutes.\nPan-sear or bake salmon until cooked.\nPlace rice in bowl.\nTop with salmon and broccoli.\nDrizzle remaining teriyaki over dish.",
    protein: 34,
    carbs: 40,
    fat: 16,
    calories: 480,
    prepTime: 22,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800"
  },
  {
    id: 44,
    name: "Sweet Potato Hash with Egg",
    ingredients: [
      { item: "Sweet potato", amount: "1 potato" },
      { item: "Eggs", amount: "2 eggs" },
      { item: "Onion", amount: "1/4 onion" },
      { item: "Bell pepper", amount: "1/2 pepper" },
      { item: "Olive oil", amount: "1 tbsp" }
    ],
    instructions: "Dice sweet potato, onion, and pepper.\nHeat oil in pan.\nCook sweet potato for 10 minutes.\nAdd onion and pepper, cook 5 minutes.\nMake two wells in hash.\nCrack eggs into wells.\nCover and cook until eggs are done.\nServe immediately.",
    protein: 12,
    carbs: 34,
    fat: 14,
    calories: 340,
    prepTime: 18,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800"
  },
  {
    id: 45,
    name: "Tomato Basil Soup",
    ingredients: [
      { item: "Tomatoes", amount: "4 tomatoes" },
      { item: "Fresh basil", amount: "1/4 cup" },
      { item: "Cream", amount: "1/4 cup" },
      { item: "Onion", amount: "1 onion" },
      { item: "Garlic", amount: "2 cloves" }
    ],
    instructions: "Sauté onion and garlic until soft.\nAdd chopped tomatoes.\nSimmer for 15 minutes.\nAdd basil and blend until smooth.\nStir in cream.\nSeason with salt and pepper.\nServe hot.",
    protein: 4,
    carbs: 18,
    fat: 8,
    calories: 170,
    prepTime: 25,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800"
  },
  {
    id: 46,
    name: "Grilled Veggie Sandwich",
    ingredients: [
      { item: "Bread", amount: "2 slices" },
      { item: "Zucchini", amount: "1 zucchini" },
      { item: "Eggplant", amount: "1/2 eggplant" },
      { item: "Bell pepper", amount: "1 pepper" },
      { item: "Cheese", amount: "50g" }
    ],
    instructions: "Slice vegetables thinly.\nGrill vegetables until tender.\nToast bread lightly.\nLayer grilled vegetables on bread.\nAdd cheese slices.\nTop with second slice.\nCut in half and serve.",
    protein: 12,
    carbs: 36,
    fat: 14,
    calories: 350,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800"
  },
  {
    id: 47,
    name: "Cottage Cheese & Fruit",
    ingredients: [
      { item: "Cottage cheese", amount: "200g" },
      { item: "Pineapple", amount: "1/2 cup" },
      { item: "Berries", amount: "1/2 cup" },
      { item: "Honey", amount: "1 tbsp" }
    ],
    instructions: "Place cottage cheese in bowl.\nTop with pineapple and berries.\nDrizzle honey over top.\nServe immediately.",
    protein: 18,
    carbs: 28,
    fat: 6,
    calories: 220,
    prepTime: 3,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800"
  },
  {
    id: 48,
    name: "Garlic Butter Chicken",
    ingredients: [
      { item: "Chicken breast", amount: "150g" },
      { item: "Garlic", amount: "3 cloves" },
      { item: "Butter", amount: "2 tbsp" },
      { item: "Fresh herbs", amount: "2 tbsp" },
      { item: "Lemon", amount: "1/2 lemon" }
    ],
    instructions: "Season chicken with salt and pepper.\nMelt butter in pan with minced garlic.\nCook chicken 6-7 minutes per side.\nAdd herbs and lemon juice.\nBaste chicken with butter sauce.\nLet rest 5 minutes.\nServe with vegetables or rice.",
    protein: 34,
    carbs: 4,
    fat: 20,
    calories: 380,
    prepTime: 25,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
  },
  {
    id: 49,
    name: "Vegan Buddha Bowl",
    ingredients: [
      { item: "Quinoa", amount: "1/2 cup" },
      { item: "Tofu", amount: "100g" },
      { item: "Avocado", amount: "1/2 avocado" },
      { item: "Spinach", amount: "1 cup" },
      { item: "Chickpeas", amount: "1/2 cup" }
    ],
    instructions: "Cook quinoa according to package.\nPan-fry cubed tofu until golden.\nArrange quinoa in bowl.\nTop with spinach, tofu, and chickpeas.\nAdd sliced avocado.\nDrizzle with tahini or dressing.\nServe immediately.",
    protein: 18,
    carbs: 46,
    fat: 14,
    calories: 420,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
  },
  {
    id: 50,
    name: "BBQ Pulled Pork",
    ingredients: [
      { item: "Pork shoulder", amount: "300g" },
      { item: "BBQ sauce", amount: "1/4 cup" },
      { item: "Bun", amount: "1 bun" },
      { item: "Coleslaw", amount: "1/2 cup" }
    ],
    instructions: "Slow cook pork for 3 hours until tender.\nShred pork with forks.\nMix with BBQ sauce.\nToast bun lightly.\nPile pulled pork on bun.\nTop with coleslaw.\nServe immediately.",
    protein: 30,
    carbs: 40,
    fat: 24,
    calories: 620,
    prepTime: 180,
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800"
  },
  {
    id: 51,
    name: "Smashed Chickpea Toast",
    ingredients: [
      { item: "Chickpeas", amount: "1 can" },
      { item: "Olive oil", amount: "1 tbsp" },
      { item: "Lemon", amount: "1/2 lemon" },
      { item: "Bread", amount: "2 slices" },
      { item: "Fresh herbs", amount: "2 tbsp" }
    ],
    instructions: "Drain and rinse chickpeas.\nMash chickpeas with fork.\nMix with olive oil, lemon juice, and herbs.\nSeason with salt and pepper.\nToast bread.\nSpread chickpea mixture on toast.\nServe immediately.",
    protein: 10,
    carbs: 28,
    fat: 10,
    calories: 260,
    prepTime: 8,
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800"
  },
  {
    id: 52,
    name: "Teriyaki Tofu Bowl",
    ingredients: [
      { item: "Tofu", amount: "200g" },
      { item: "Rice", amount: "3/4 cup" },
      { item: "Teriyaki", amount: "3 tbsp" },
      { item: "Broccoli", amount: "1 cup" },
      { item: "Carrot", amount: "1 carrot" }
    ],
    instructions: "Cook rice according to package.\nCube tofu and pan-fry until golden.\nSteam broccoli and sliced carrot.\nAdd teriyaki sauce to tofu.\nPlace rice in bowl.\nTop with tofu and vegetables.\nServe immediately.",
    protein: 20,
    carbs: 48,
    fat: 12,
    calories: 420,
    prepTime: 18,
    image: "https://images.unsplash.com/photo-1546069901-eacef0df6022?w=800"
  },
  {
    id: 53,
    name: "Cajun Shrimp & Rice",
    ingredients: [
      { item: "Shrimp", amount: "200g" },
      { item: "Rice", amount: "3/4 cup" },
      { item: "Cajun seasoning", amount: "2 tsp" },
      { item: "Bell pepper", amount: "1 pepper" },
      { item: "Onion", amount: "1 onion" }
    ],
    instructions: "Cook rice according to package.\nSeason shrimp with Cajun spices.\nSauté sliced onion and pepper.\nAdd shrimp and cook until pink.\nCombine with rice.\nSeason to taste.\nServe hot.",
    protein: 28,
    carbs: 46,
    fat: 10,
    calories: 430,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800"
  },
  {
    id: 54,
    name: "Mango Chicken Salad",
    ingredients: [
      { item: "Chicken", amount: "150g" },
      { item: "Mango", amount: "1 mango" },
      { item: "Lettuce", amount: "2 cups" },
      { item: "Red onion", amount: "1/4 onion" },
      { item: "Lime", amount: "1 lime" }
    ],
    instructions: "Grill and slice chicken.\nDice mango.\nSlice red onion thinly.\nArrange lettuce in bowl.\nTop with chicken, mango, and onion.\nSqueeze lime juice over.\nSeason and serve.",
    protein: 30,
    carbs: 18,
    fat: 8,
    calories: 320,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
  },
  {
    id: 55,
    name: "Polenta with Mushrooms",
    ingredients: [
      { item: "Polenta", amount: "1 cup" },
      { item: "Mushrooms", amount: "200g" },
      { item: "Parmesan", amount: "50g" },
      { item: "Garlic", amount: "2 cloves" },
      { item: "Fresh thyme", amount: "1 tbsp" }
    ],
    instructions: "Cook polenta according to package.\nSauté mushrooms with garlic and thyme.\nStir parmesan into cooked polenta.\nPlate polenta.\nTop with mushroom mixture.\nServe immediately.",
    protein: 8,
    carbs: 46,
    fat: 12,
    calories: 360,
    prepTime: 30,
    image: "https://images.unsplash.com/photo-1476124369491-f61c20c8a4a6?w=800"
  },
  {
    id: 56,
    name: "Italian Sausage Pasta",
    ingredients: [
      { item: "Italian sausage", amount: "200g" },
      { item: "Pasta", amount: "150g" },
      { item: "Tomato sauce", amount: "1 cup" },
      { item: "Bell pepper", amount: "1 pepper" },
      { item: "Onion", amount: "1 onion" }
    ],
    instructions: "Cook pasta according to package.\nBrown sausage in pan.\nAdd sliced peppers and onions.\nCook until softened.\nAdd tomato sauce and simmer.\nToss with drained pasta.\nServe hot.",
    protein: 30,
    carbs: 60,
    fat: 22,
    calories: 640,
    prepTime: 30,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
  },
  {
    id: 57,
    name: "Green Smoothie",
    ingredients: [
      { item: "Spinach", amount: "1 cup" },
      { item: "Banana", amount: "1 banana" },
      { item: "Apple", amount: "1 apple" },
      { item: "Almond milk", amount: "1 cup" },
      { item: "Chia seeds", amount: "1 tbsp" }
    ],
    instructions: "Add all ingredients to blender.\nBlend until smooth.\nAdd more milk if too thick.\nPour into glass.\nServe immediately.",
    protein: 8,
    carbs: 40,
    fat: 6,
    calories: 220,
    prepTime: 5,
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800"
  },
  {
    id: 58,
    name: "Beet & Goat Cheese Salad",
    ingredients: [
      { item: "Beets", amount: "2 beets" },
      { item: "Goat cheese", amount: "100g" },
      { item: "Walnuts", amount: "1/4 cup" },
      { item: "Arugula", amount: "2 cups" },
      { item: "Olive oil", amount: "2 tbsp" }
    ],
    instructions: "Roast beets until tender, slice.\nArrange arugula on plate.\nTop with beet slices.\nCrumble goat cheese over.\nAdd walnuts.\nDrizzle with olive oil.\nServe immediately.",
    protein: 8,
    carbs: 12,
    fat: 16,
    calories: 240,
    prepTime: 12,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
  },
  {
    id: 59,
    name: "Chicken Teriyaki Skewers",
    ingredients: [
      { item: "Chicken", amount: "200g" },
      { item: "Teriyaki", amount: "1/4 cup" },
      { item: "Bell pepper", amount: "1 pepper" },
      { item: "Onion", amount: "1 onion" },
      { item: "Wooden skewers", amount: "4 skewers" }
    ],
    instructions: "Cut chicken into cubes.\nMarinate in teriyaki for 15 minutes.\nCut peppers and onion into chunks.\nThread alternating chicken and vegetables onto skewers.\nGrill or bake until chicken is cooked.\nBrush with remaining teriyaki.\nServe hot.",
    protein: 32,
    carbs: 12,
    fat: 10,
    calories: 300,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800"
  },
]

export default recipes;