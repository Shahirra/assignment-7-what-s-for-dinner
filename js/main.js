// =====================================
// 1. Recipes Data
// =====================================

var recipes = [

    {
        name: "BBQ Pulled Pork",
        image: "BBQ Pulled Pork.jpg",
        rating: "4.7",
        reviews: "412 reviews",
        prepTime: "15 min",
        cookTime: "240 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "American",
        description: "Slow-cooked tender pork in smoky barbecue sauce",

        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ],

        instructions: [
            "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on burger buns with coleslaw."
        ],

        nutrition: [
            { name: "Calories", value: "620 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "48g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "52g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "22g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "1180mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months"
        ]
    },

    {
        name: "Beef Tacos",
        image: "Beef Tacos.jpg",
        rating: "4.8",
        reviews: "328 reviews",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "Mexican",
        description: "Flavorful beef tacos with fresh vegetables and spices",

        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, chopped",
            "2 tablespoons taco seasoning",
            "1 tomato, diced",
            "1 cup shredded lettuce",
            "1/2 cup shredded cheese",
            "Sour cream for serving"
        ],

        instructions: [
            "Heat a pan over medium heat.",
            "Add the ground beef and chopped onion.",
            "Cook until the beef is browned.",
            "Add taco seasoning and a little water.",
            "Simmer until the sauce thickens.",
            "Fill taco shells with beef, lettuce, tomato and cheese.",
            "Serve with sour cream."
        ],

        nutrition: [
            { name: "Calories", value: "450 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "28g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "35g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "21g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "4g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "780mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use fresh taco seasoning for better flavor",
            "Drain excess fat from the beef",
            "Warm taco shells before serving",
            "Add fresh lime juice for extra flavor"
        ]
    },

    {
        name: "Caesar Salad",
        image: "Caesar Salad.jpg",
        rating: "4.6",
        reviews: "256 reviews",
        prepTime: "15 min",
        cookTime: "10 min",
        servings: "2 people",
        difficulty: "Easy",
        cuisine: "Italian",
        description: "Fresh crispy lettuce with creamy Caesar dressing",

        ingredients: [
            "1 large romaine lettuce",
            "1 cup croutons",
            "1/2 cup Parmesan cheese",
            "2 tablespoons olive oil",
            "1/2 cup Caesar dressing",
            "1 garlic clove",
            "Black pepper",
            "Lemon juice"
        ],

        instructions: [
            "Wash and dry the lettuce leaves.",
            "Cut the lettuce into bite-sized pieces.",
            "Mix olive oil, garlic and lemon juice.",
            "Add Caesar dressing and mix well.",
            "Add lettuce and toss gently.",
            "Top with croutons and Parmesan cheese."
        ],

        nutrition: [
            { name: "Calories", value: "320 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "12g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "18g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "22g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "650mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use cold and crisp lettuce",
            "Add dressing just before serving",
            "Make homemade croutons for extra crunch",
            "Use freshly grated Parmesan cheese"
        ]
    },

    {
        name: "Caprese Sandwich",
        image: "Caprese Sandwich.jpg",
        rating: "4.7",
        reviews: "198 reviews",
        prepTime: "10 min",
        cookTime: "5 min",
        servings: "2 people",
        difficulty: "Easy",
        cuisine: "Italian",
        description: "Fresh mozzarella, tomatoes and basil in toasted bread",

        ingredients: [
            "2 ciabatta rolls",
            "150g fresh mozzarella",
            "2 fresh tomatoes",
            "Fresh basil leaves",
            "2 tablespoons pesto",
            "1 tablespoon olive oil",
            "Black pepper",
            "Balsamic glaze"
        ],

        instructions: [
            "Slice the ciabatta rolls in half.",
            "Spread pesto over the bread.",
            "Slice tomatoes and mozzarella.",
            "Layer tomatoes, mozzarella and basil.",
            "Drizzle with olive oil and balsamic glaze.",
            "Close the sandwich and serve."
        ],

        nutrition: [
            { name: "Calories", value: "390 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "19g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "42g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "16g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "620mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use ripe tomatoes for the best taste",
            "Choose fresh mozzarella",
            "Toast the bread lightly",
            "Add fresh basil just before serving"
        ]
    },

    {
        name: "Chicken Stir-Fry",
        image: "Chicken Stir-Fry.jpg",
        rating: "4.8",
        reviews: "305 reviews",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "Asian",
        description: "Tender chicken with colorful vegetables in savory sauce",

        ingredients: [
            "500g chicken breast",
            "1 red bell pepper",
            "1 green bell pepper",
            "1 carrot",
            "1 onion",
            "3 tablespoons soy sauce",
            "2 tablespoons vegetable oil",
            "2 garlic cloves"
        ],

        instructions: [
            "Cut chicken into small pieces.",
            "Slice all vegetables.",
            "Heat oil in a large pan.",
            "Cook chicken until golden and fully cooked.",
            "Add garlic and vegetables.",
            "Add soy sauce and stir well.",
            "Cook for a few minutes and serve."
        ],

        nutrition: [
            { name: "Calories", value: "340 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "35g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "20g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "13g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "4g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "850mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Cut chicken into equal-sized pieces",
            "Cook vegetables over high heat",
            "Do not overcrowd the pan",
            "Serve immediately for the best texture"
        ]
    },

    {
        name: "Chicken Tikka Masala",
        image: "Chicken Tikka Masala.jpg",
        rating: "4.9",
        reviews: "420 reviews",
        prepTime: "20 min",
        cookTime: "30 min",
        servings: "4 people",
        difficulty: "Medium",
        cuisine: "Indian",
        description: "Tender chicken in a rich and creamy tomato sauce",

        ingredients: [
            "600g chicken breast",
            "1 cup plain yogurt",
            "1 onion",
            "2 garlic cloves",
            "1 tablespoon ginger",
            "1 cup tomato sauce",
            "1/2 cup heavy cream",
            "2 tablespoons tikka masala spice"
        ],

        instructions: [
            "Cut chicken into cubes.",
            "Mix chicken with yogurt and spices.",
            "Let chicken marinate for at least 30 minutes.",
            "Cook chicken in a hot pan until browned.",
            "Cook onion, garlic and ginger.",
            "Add tomato sauce and simmer.",
            "Add cream and chicken.",
            "Cook until the sauce thickens."
        ],

        nutrition: [
            { name: "Calories", value: "480 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "38g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "18g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "28g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "720mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Marinate chicken for deeper flavor",
            "Use fresh ginger and garlic",
            "Add cream slowly",
            "Serve with warm basmati rice"
        ]
    },

    {
        name: "Classic Beef Burger",
        image: "Classic Beef Burger.jpg",
        rating: "4.8",
        reviews: "510 reviews",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "American",
        description: "Juicy homemade beef burgers with fresh toppings",

        ingredients: [
            "500g ground beef",
            "4 burger buns",
            "4 cheese slices",
            "1 tomato",
            "Lettuce leaves",
            "1 onion",
            "Salt and black pepper",
            "Burger sauce"
        ],

        instructions: [
            "Season ground beef with salt and pepper.",
            "Shape the beef into four patties.",
            "Heat a grill or pan.",
            "Cook patties until fully cooked.",
            "Add cheese during the final minute.",
            "Toast burger buns.",
            "Assemble burgers with vegetables and sauce."
        ],

        nutrition: [
            { name: "Calories", value: "550 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "32g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "40g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "27g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "2g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "900mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Choose ground beef with some fat",
            "Avoid pressing patties while cooking",
            "Toast buns before assembling",
            "Let burgers rest briefly before serving"
        ]
    },

    {
        name: "Creamy Spaghetti Carbonara",
        image: "Creamy Spaghetti Carbonara.jpg",
        rating: "4.9",
        reviews: "380 reviews",
        prepTime: "10 min",
        cookTime: "20 min",
        servings: "4 people",
        difficulty: "Medium",
        cuisine: "Italian",
        description: "Creamy spaghetti with Parmesan and crispy bacon",

        ingredients: [
            "400g spaghetti",
            "150g bacon",
            "2 eggs",
            "1/2 cup Parmesan cheese",
            "2 garlic cloves",
            "1 tablespoon olive oil",
            "Black pepper",
            "Salt"
        ],

        instructions: [
            "Cook spaghetti in salted boiling water.",
            "Cook bacon in a pan until crispy.",
            "Mix eggs with Parmesan and black pepper.",
            "Drain pasta and reserve some cooking water.",
            "Add hot pasta to the bacon.",
            "Remove pan from heat.",
            "Add egg mixture and stir until creamy.",
            "Serve with extra Parmesan."
        ],

        nutrition: [
            { name: "Calories", value: "520 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "24g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "58g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "22g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "850mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use freshly grated Parmesan",
            "Keep some pasta water for the sauce",
            "Remove the pan from heat before adding eggs",
            "Serve immediately while creamy"
        ]
    },

    {
        name: "French Onion Soup",
        image: "French Onion Soup.jpg",
        rating: "4.7",
        reviews: "230 reviews",
        prepTime: "15 min",
        cookTime: "50 min",
        servings: "4 people",
        difficulty: "Medium",
        cuisine: "French",
        description: "Rich caramelized onion soup topped with melted cheese",

        ingredients: [
            "5 large onions",
            "2 tablespoons butter",
            "1 tablespoon olive oil",
            "4 cups beef broth",
            "1 teaspoon thyme",
            "4 bread slices",
            "1 cup Gruyere cheese",
            "Salt and pepper"
        ],

        instructions: [
            "Slice onions thinly.",
            "Heat butter and oil in a large pot.",
            "Cook onions slowly until caramelized.",
            "Add thyme and beef broth.",
            "Simmer for 20 minutes.",
            "Pour soup into oven-safe bowls.",
            "Top with bread and cheese.",
            "Broil until cheese melts."
        ],

        nutrition: [
            { name: "Calories", value: "310 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "14g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "32g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "14g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "4g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "900mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Cook onions slowly for deep flavor",
            "Stir onions regularly",
            "Use good-quality broth",
            "Broil cheese just before serving"
        ]
    },

    {
        name: "Greek Moussaka",
        image: "Greek Moussaka.jpg",
        rating: "4.8",
        reviews: "290 reviews",
        prepTime: "30 min",
        cookTime: "60 min",
        servings: "6 people",
        difficulty: "Medium",
        cuisine: "Greek",
        description: "Traditional baked layers of eggplant and meat sauce",

        ingredients: [
            "2 large eggplants",
            "500g ground beef",
            "1 onion",
            "2 cups tomato sauce",
            "2 tablespoons olive oil",
            "1/2 teaspoon cinnamon",
            "2 cups béchamel sauce",
            "1/2 cup grated cheese"
        ],

        instructions: [
            "Slice eggplants and roast until tender.",
            "Cook onion and ground beef in a pan.",
            "Add tomato sauce and cinnamon.",
            "Simmer the meat sauce.",
            "Arrange eggplant in a baking dish.",
            "Add the meat sauce.",
            "Spread béchamel sauce on top.",
            "Sprinkle cheese and bake until golden."
        ],

        nutrition: [
            { name: "Calories", value: "430 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "25g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "28g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "24g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "5g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "760mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Salt eggplant before cooking to reduce moisture",
            "Allow the meat sauce to thicken",
            "Spread béchamel evenly",
            "Rest before slicing"
        ]
    },

    {
        name: "Honey Garlic Salmon",
        image: "Honey Garlic Salmon.jpg",
        rating: "4.9",
        reviews: "340 reviews",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        difficulty: "Easy",
        cuisine: "Asian",
        description: "Tender salmon glazed with sweet honey garlic sauce",

        ingredients: [
            "2 salmon fillets",
            "3 tablespoons honey",
            "3 garlic cloves",
            "2 tablespoons soy sauce",
            "1 tablespoon lemon juice",
            "1 tablespoon olive oil",
            "Black pepper",
            "Fresh parsley"
        ],

        instructions: [
            "Pat salmon fillets dry.",
            "Mix honey, garlic, soy sauce and lemon juice.",
            "Heat olive oil in a pan.",
            "Cook salmon on both sides.",
            "Pour the honey garlic sauce over salmon.",
            "Cook until the sauce becomes glossy.",
            "Garnish with parsley and serve."
        ],

        nutrition: [
            { name: "Calories", value: "410 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "36g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "22g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "19g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "0g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "680mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use fresh salmon fillets",
            "Do not overcook the salmon",
            "Add lemon juice for freshness",
            "Brush extra glaze before serving"
        ]
    },

    {
        name: "Lasagna Bolognese",
        image: "Lasagna Bolognese.jpg",
        rating: "4.9",
        reviews: "480 reviews",
        prepTime: "30 min",
        cookTime: "50 min",
        servings: "6 people",
        difficulty: "Medium",
        cuisine: "Italian",
        description: "Classic layered pasta with rich meat sauce and cheese",

        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "1 onion",
            "2 cups tomato sauce",
            "2 cups béchamel sauce",
            "1 cup mozzarella cheese",
            "1/2 cup Parmesan",
            "Olive oil"
        ],

        instructions: [
            "Cook onion and ground beef in olive oil.",
            "Add tomato sauce and simmer.",
            "Prepare béchamel sauce.",
            "Spread meat sauce in a baking dish.",
            "Add a layer of lasagna sheets.",
            "Add béchamel and cheese.",
            "Repeat the layers.",
            "Bake until golden and bubbling."
        ],

        nutrition: [
            { name: "Calories", value: "560 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "32g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "48g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "25g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "4g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "850mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Let the meat sauce simmer slowly",
            "Do not add too much sauce between layers",
            "Cover with foil during the first part of baking",
            "Rest before cutting into portions"
        ]
    },

    {
        name: "Margherita Pizza",
        image: "Margherita Pizza.jpg",
        rating: "4.8",
        reviews: "390 reviews",
        prepTime: "20 min",
        cookTime: "15 min",
        servings: "4 people",
        difficulty: "Medium",
        cuisine: "Italian",
        description: "Classic Italian pizza with tomato, mozzarella and basil",

        ingredients: [
            "1 pizza dough",
            "1/2 cup tomato sauce",
            "200g fresh mozzarella",
            "Fresh basil leaves",
            "1 tablespoon olive oil",
            "1 garlic clove",
            "Salt",
            "Dried oregano"
        ],

        instructions: [
            "Preheat oven to a high temperature.",
            "Roll out the pizza dough.",
            "Spread tomato sauce over the dough.",
            "Add mozzarella slices.",
            "Drizzle with olive oil.",
            "Bake until crust is golden.",
            "Add fresh basil before serving."
        ],

        nutrition: [
            { name: "Calories", value: "290 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "13g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "38g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "10g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "2g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "620mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Preheat the oven thoroughly",
            "Use fresh mozzarella",
            "Avoid adding too much sauce",
            "Add basil after baking"
        ]
    },

    {
        name: "Mediterranean Quinoa Bowl",
        image: "Mediterranean Quinoa Bowl.jpg",
        rating: "4.7",
        reviews: "210 reviews",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "2 people",
        difficulty: "Easy",
        cuisine: "Mediterranean",
        description: "Healthy quinoa bowl with fresh vegetables and feta",

        ingredients: [
            "1 cup quinoa",
            "1 cucumber",
            "1 cup cherry tomatoes",
            "1/2 red onion",
            "1/2 cup feta cheese",
            "1/4 cup olives",
            "2 tablespoons olive oil",
            "Lemon juice"
        ],

        instructions: [
            "Rinse quinoa under cold water.",
            "Cook quinoa according to package instructions.",
            "Allow quinoa to cool slightly.",
            "Chop cucumber, tomatoes and onion.",
            "Mix olive oil and lemon juice.",
            "Combine quinoa and vegetables.",
            "Add feta and olives.",
            "Drizzle with dressing and serve."
        ],

        nutrition: [
            { name: "Calories", value: "390 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "13g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "45g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "18g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "7g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "540mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Rinse quinoa before cooking",
            "Let quinoa cool before mixing",
            "Use fresh lemon juice",
            "Add feta just before serving"
        ]
    },

    {
        name: "Pad Thai",
        image: "Pad Thai.jpg",
        rating: "4.8",
        reviews: "360 reviews",
        prepTime: "20 min",
        cookTime: "15 min",
        servings: "3 people",
        difficulty: "Medium",
        cuisine: "Thai",
        description: "Classic Thai noodles with vegetables, peanuts and sauce",

        ingredients: [
            "200g rice noodles",
            "200g shrimp or chicken",
            "2 eggs",
            "1 cup bean sprouts",
            "2 tablespoons fish sauce",
            "2 tablespoons tamarind sauce",
            "1 tablespoon sugar",
            "Crushed peanuts"
        ],

        instructions: [
            "Soak rice noodles until softened.",
            "Mix fish sauce, tamarind and sugar.",
            "Cook shrimp or chicken in a hot pan.",
            "Add eggs and scramble.",
            "Add noodles and sauce.",
            "Toss everything together.",
            "Add bean sprouts.",
            "Serve with crushed peanuts."
        ],

        nutrition: [
            { name: "Calories", value: "430 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "24g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "52g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "14g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "920mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Do not over-soak the noodles",
            "Prepare the sauce before cooking",
            "Cook over high heat",
            "Add peanuts just before serving"
        ]
    },

    {
        name: "Shrimp Scampi",
        image: "Shrimp Scampi.jpg",
        rating: "4.8",
        reviews: "275 reviews",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "3 people",
        difficulty: "Easy",
        cuisine: "Italian",
        description: "Juicy shrimp cooked in garlic butter and lemon sauce",

        ingredients: [
            "500g shrimp",
            "3 tablespoons butter",
            "3 garlic cloves",
            "2 tablespoons olive oil",
            "2 tablespoons lemon juice",
            "Fresh parsley",
            "Black pepper",
            "Cooked pasta for serving"
        ],

        instructions: [
            "Peel and clean the shrimp.",
            "Heat olive oil and butter in a pan.",
            "Add garlic and cook briefly.",
            "Add shrimp and season with pepper.",
            "Cook until shrimp turn pink.",
            "Add lemon juice and parsley.",
            "Toss with cooked pasta and serve."
        ],

        nutrition: [
            { name: "Calories", value: "360 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "29g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "32g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "13g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "2g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "690mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Pat shrimp dry before cooking",
            "Avoid overcooking shrimp",
            "Use fresh garlic",
            "Finish with fresh lemon juice"
        ]
    },

    {
        name: "Teriyaki Chicken Bowl",
        image: "Teriyaki Chicken Bowl.jpg",
        rating: "4.8",
        reviews: "310 reviews",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "2 people",
        difficulty: "Easy",
        cuisine: "Japanese",
        description: "Sweet and savory teriyaki chicken served with rice",

        ingredients: [
            "400g chicken breast",
            "2 cups cooked rice",
            "3 tablespoons soy sauce",
            "2 tablespoons honey",
            "1 tablespoon rice vinegar",
            "2 garlic cloves",
            "1 teaspoon ginger",
            "Sesame seeds and spring onions"
        ],

        instructions: [
            "Cut chicken into bite-sized pieces.",
            "Mix soy sauce, honey and rice vinegar.",
            "Cook chicken in a hot pan.",
            "Add garlic and ginger.",
            "Pour in the teriyaki sauce.",
            "Simmer until the sauce thickens.",
            "Serve over cooked rice.",
            "Garnish with sesame seeds."
        ],

        nutrition: [
            { name: "Calories", value: "490 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "36g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "58g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "12g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "2g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "850mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Cut chicken into even pieces",
            "Use fresh ginger",
            "Simmer sauce until glossy",
            "Garnish with sesame seeds before serving"
        ]
    },

    {
        name: "Thai Green Curry",
        image: "Thai Green Curry.jpg",
        rating: "4.9",
        reviews: "295 reviews",
        prepTime: "15 min",
        cookTime: "25 min",
        servings: "4 people",
        difficulty: "Medium",
        cuisine: "Thai",
        description: "Creamy coconut curry with vegetables and aromatic spices",

        ingredients: [
            "400g chicken breast",
            "2 tablespoons green curry paste",
            "1 can coconut milk",
            "1 bell pepper",
            "1 cup bamboo shoots",
            "1 tablespoon fish sauce",
            "1 teaspoon sugar",
            "Fresh basil leaves"
        ],

        instructions: [
            "Cut chicken into small pieces.",
            "Heat curry paste in a pan.",
            "Add coconut milk and stir.",
            "Add chicken and simmer.",
            "Add bell pepper and bamboo shoots.",
            "Season with fish sauce and sugar.",
            "Cook until chicken is fully cooked.",
            "Garnish with basil and serve."
        ],

        nutrition: [
            { name: "Calories", value: "440 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "30g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "16g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "29g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "3g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "780mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Use good-quality green curry paste",
            "Do not boil coconut milk too hard",
            "Adjust curry paste to your taste",
            "Add fresh basil at the end"
        ]
    },

    {
        name: "Vegetable Curry",
        image: "Vegetable Curry.jpg",
        rating: "4.7",
        reviews: "225 reviews",
        prepTime: "15 min",
        cookTime: "30 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "Indian",
        description: "Colorful vegetables simmered in a rich aromatic curry sauce",

        ingredients: [
            "2 potatoes",
            "1 carrot",
            "1 cup cauliflower",
            "1 cup peas",
            "1 onion",
            "1 cup coconut milk",
            "2 tablespoons curry powder",
            "2 tablespoons olive oil"
        ],

        instructions: [
            "Chop all vegetables into small pieces.",
            "Heat oil in a large pot.",
            "Cook onion until soft.",
            "Add curry powder and stir.",
            "Add potatoes, carrots and cauliflower.",
            "Pour in coconut milk and a little water.",
            "Simmer until vegetables are tender.",
            "Add peas and cook for a few more minutes."
        ],

        nutrition: [
            { name: "Calories", value: "320 kcal", icon: "fa-fire", color: "orange" },
            { name: "Protein", value: "8g", icon: "fa-dumbbell", color: "blue" },
            { name: "Carbohydrates", value: "38g", icon: "fa-wheat-awn", color: "yellow" },
            { name: "Fat", value: "16g", icon: "fa-droplet", color: "red" },
            { name: "Fiber", value: "8g", icon: "fa-seedling", color: "green" },
            { name: "Sodium", value: "480mg", icon: "fa-cube", color: "pink" }
        ],

        tips: [
            "Cut vegetables into similar sizes",
            "Add vegetables according to cooking time",
            "Adjust spices to your taste",
            "Serve with warm rice"
        ]
    }

];


// =====================================
// 2. Current Recipe Index
// =====================================

var currentRecipeIndex = 0;


// =====================================
// 3. Display Recipe Information
// =====================================

function displayRecipe() {

    var recipe = recipes[currentRecipeIndex];

    // Recipe Image
    document.getElementById("recipeImage").src =
        "./images/" + recipe.image;

    document.getElementById("recipeImage").alt = recipe.name;

    // Recipe Rating
    document.getElementById("recipeRating").innerHTML =
        recipe.rating;

    document.getElementById("reviewCount").innerHTML =
        "(" + recipe.reviews + ")";

    // Recipe Statistics
    document.getElementById("prepTime").innerHTML =
        recipe.prepTime;

    document.getElementById("cookTime").innerHTML =
        recipe.cookTime;

    document.getElementById("servings").innerHTML =
        recipe.servings;


    // Extended Preparation Time Condition

    var totalTime =
        parseInt(recipe.prepTime) + parseInt(recipe.cookTime);

    if (totalTime > 45) {

        document.getElementById("extendedAlert").style.display = "flex";

    } else {

        document.getElementById("extendedAlert").style.display = "none";

    }


    // Recipe Details
    document.getElementById("recipeTitle").innerHTML =
        recipe.name;

    document.getElementById("recipeDescription").innerHTML =
        recipe.description;

    document.getElementById("difficulty").innerHTML =
        recipe.difficulty;

    document.getElementById("cuisine").innerHTML =
        recipe.cuisine;


    // Display Recipe Tabs
    displayIngredients(recipe.ingredients);
    displayInstructions(recipe.instructions);
    displayNutrition(recipe.nutrition);
    displayTips(recipe.tips);

}


// =====================================
// 4. Display Ingredients
// =====================================

function displayIngredients(ingredients) {

    var ingredientsList =
        document.getElementById("ingredientsList");

    ingredientsList.innerHTML = "";

    for (var i = 0; i < ingredients.length; i++) {

        ingredientsList.innerHTML +=
            "<li>" + ingredients[i] + "</li>";

    }

}


// =====================================
// 5. Display Instructions
// =====================================

function displayInstructions(instructions) {

    var instructionsContent =
        document.getElementById("instructionsContent");

    instructionsContent.innerHTML =
        '<h3>Preparation Instructions</h3><div class="instructions-list">';

    for (var i = 0; i < instructions.length; i++) {

        instructionsContent.innerHTML +=
            '<div class="instruction-item">' +
                '<span class="instruction-number">' +
                    (i + 1) +
                '</span>' +
                '<p>' + instructions[i] + '</p>' +
            '</div>';

    }

    instructionsContent.innerHTML += "</div>";

}


// =====================================
// 6. Display Nutrition
// =====================================

function displayNutrition(nutrition) {

    var nutritionContent =
        document.getElementById("nutritionContent");

    var nutritionHTML = '<div class="nutrition-grid">';

    for (var i = 0; i < nutrition.length; i++) {

        nutritionHTML +=
            '<div class="nutrition-card">' +

                '<div class="nutrition-left">' +

                    '<div class="nutrition-icon ' +
                        nutrition[i].color + '">' +

                        '<i class="fa-solid ' +
                            nutrition[i].icon + '"></i>' +

                    '</div>' +

                    '<span class="nutrition-name">' +
                        nutrition[i].name +
                    '</span>' +

                '</div>' +

                '<strong class="nutrition-value">' +
                    nutrition[i].value +
                '</strong>' +

            '</div>';

    }

    nutritionHTML += '</div>';

    nutritionContent.innerHTML = nutritionHTML;

}


// =====================================
// 7. Display Chef's Tips
// =====================================

function displayTips(tips) {

    var tipsContent =
        document.getElementById("tipsContent");

    tipsContent.innerHTML = "";

    for (var i = 0; i < tips.length; i++) {

        tipsContent.innerHTML +=

            '<div class="tip-item">' +

                '<span class="tip-icon">' +
                    '<i class="fa-solid fa-check"></i>' +
                '</span>' +

                '<p>' + tips[i] + '</p>' +

            '</div>';

    }

}


// =====================================
// 8. Try Another Recipe
// =====================================

function tryAnotherRecipe() {

    currentRecipeIndex++;

    if (currentRecipeIndex >= recipes.length) {

        currentRecipeIndex = 0;

    }

    displayRecipe();

}


// =====================================
// 9. Display First Recipe
// =====================================

displayRecipe();