var meals = [
    {
        name: "Teriyaki Chicken Bowl",
        desc: "Sweet and savory chicken over rice with vegetables",
        difficulty: "Easy",
        region: "Asian",
        rating: 4.7,
        reviews: 367,
        PrepTime: 15,
        CookTime: 20,
        Servings: 2,
        isExtended: false,
        ingredients: [
            "400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "1 broccoli head, florets",
            "1 carrot, julienned",
            "Sesame seeds",
            "Green onions, sliced",
            "1 tablespoon sesame oil"
        ],
        instrucions: [
            "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
            "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
            "Meanwhile, steam broccoli and carrots until tender-crisp.",
            "Divide rice between bowls.",
            "Top with teriyaki chicken and steamed vegetables."
        ],
        chefstips: [
            "Use chicken thighs for juicier meat",
            "Make homemade teriyaki sauce for better flavor control",
            "Add edamame for extra protein",
            "Meal prep by cooking rice and chicken ahead"
        ],
        nutrition: {
            Calories: 540,
            Protein: 42,
            Carbohydrates: 58,
            Fat: 14,
            Fiber: 4,
            Sodium: 1240
        },
        imgsource: "img/TeriyakiChickenBowl.avif"
    },
    {
        name: "Spaghetti Carbonara",
        desc: "Classic Italian pasta with creamy egg sauce, pancetta, and cheese",
        difficulty: "Medium",
        region: "Italian",
        rating: 4.8,
        reviews: 521,
        PrepTime: 10,
        CookTime: 20,
        Servings: 4,
        isExtended: false,
        ingredients: [
            "200g spaghetti",
            "100g pancetta, diced",
            "2 eggs",
            "1/2 cup grated Parmesan cheese",
            "1/4 cup grated Pecorino Romano cheese",
            "2 cloves garlic, minced",
            "Black pepper",
            "Olive oil"
        ],
        instrucions: [
            "Cook spaghetti in salted water until al dente.",
            "In a pan, cook pancetta in olive oil until crispy. Remove and set aside.",
            "Whisk eggs, cheeses, and black pepper in a bowl.",
            "Drain pasta, reserving some pasta water.",
            "Toss pasta with pancetta and egg mixture, adding pasta water to achieve desired sauce consistency."
        ],
        chefstips: [
            "Use freshly cracked black pepper for better flavor",
            "Don’t overcook the egg mixture—let the heat of the pasta cook it gently.",
            "Add extra cheese for a richer sauce."
        ],
        nutrition: {
            Calories: 650,
            Protein: 28,
            Carbohydrates: 75,
            Fat: 25,
            Fiber: 3,
            Sodium: 950
        },
        imgsource: "img/ClassicBeefBurger.avif"
    },
    {
        name: "Cauliflower Tacos",
        desc: "Vibrant tacos with roasted cauliflower, avocado, and spicy crema",
        difficulty: "Easy",
        region: "Mexican",
        rating: 4.5,
        reviews: 180,
        PrepTime: 10,
        CookTime: 25,
        Servings: 4,
        isExtended: false,
        ingredients: [
            "1 medium cauliflower, chopped",
            "1 tablespoon olive oil",
            "1 teaspoon chili powder",
            "1 teaspoon cumin",
            "1/2 teaspoon paprika",
            "4 small tortillas",
            "1 avocado, sliced",
            "1/2 cup Greek yogurt",
            "1 tablespoon lime juice",
            "Cilantro, for garnish"
        ],
        instrucions: [
            "Preheat oven to 400°F (200°C). Toss cauliflower with olive oil, chili powder, cumin, and paprika.",
            "Roast cauliflower for 20 minutes, or until tender and crispy.",
            "In a bowl, mix Greek yogurt and lime juice to create the crema.",
            "Warm tortillas and fill them with roasted cauliflower, avocado slices, and a drizzle of crema.",
            "Garnish with cilantro and serve."
        ],
        chefstips: [
            "Use cauliflower florets of even size for uniform cooking.",
            "Add pickled onions for a tangy crunch."
        ],
        nutrition: {
            Calories: 350,
            Protein: 8,
            Carbohydrates: 45,
            Fat: 18,
            Fiber: 12,
            Sodium: 480
        },
        imgsource: "img/GreekMoussaka.avif"
    },
    {
        name: "Chicken Caesar Salad",
        desc: "A fresh salad with grilled chicken, romaine, croutons, and Caesar dressing",
        difficulty: "Easy",
        region: "American",
        rating: 4.6,
        reviews: 302,
        PrepTime: 60,
        CookTime: 15,
        Servings: 2,
        isExtended: true,
        ingredients: [
            "2 chicken breasts",
            "4 cups romaine lettuce, chopped",
            "1/2 cup croutons",
            "1/4 cup grated Parmesan cheese",
            "1/4 cup Caesar dressing",
            "Olive oil",
            "Salt and pepper"
        ],
        instrucions: [
            "Season chicken breasts with salt and pepper, then grill until cooked through.",
            "Slice chicken into strips.",
            "In a large bowl, toss romaine lettuce with Caesar dressing.",
            "Top with grilled chicken, croutons, and Parmesan cheese."
        ],
        chefstips: [
            "Grill chicken over medium heat for a juicy result.",
            "Make your own Caesar dressing for an extra burst of flavor."
        ],
        nutrition: {
            Calories: 450,
            Protein: 38,
            Carbohydrates: 12,
            Fat: 28,
            Fiber: 3,
            Sodium: 850
        },
        imgsource: "img/ChickenStirFry.avif"
    },
    {
        name: "Beef Stir-Fry",
        desc: "Quick and flavorful stir-fried beef with colorful vegetables",
        difficulty: "Medium",
        region: "Asian",
        rating: 4.4,
        reviews: 412,
        PrepTime: 45,
        CookTime: 15,
        Servings: 3,
        isExtended: true,
        ingredients: [
            "500g beef sirloin, thinly sliced",
            "1 bell pepper, sliced",
            "1 onion, sliced",
            "2 cloves garlic, minced",
            "2 tablespoons soy sauce",
            "1 tablespoon oyster sauce",
            "1 tablespoon hoisin sauce",
            "1 tablespoon sesame oil",
            "2 teaspoons cornstarch"
        ],
        instrucions: [
            "In a hot pan, stir-fry beef in sesame oil until browned, then remove and set aside.",
            "In the same pan, stir-fry garlic, bell pepper, and onion for 3-4 minutes.",
            "Return beef to the pan, then add soy sauce, oyster sauce, and hoisin sauce. Stir until well combined.",
            "Thicken sauce with cornstarch dissolved in a bit of water.",
            "Serve hot with rice or noodles."
        ],
        chefstips: [
            "Slice beef against the grain for tender results.",
            "Add more vegetables like snap peas or mushrooms for variety."
        ],
        nutrition: {
            Calories: 500,
            Protein: 45,
            Carbohydrates: 25,
            Fat: 25,
            Fiber: 5,
            Sodium: 1050
        },
        imgsource: "img/CaesarSalad.avif"
    }
];

var mealname = document.getElementById('name');
var mealdifficulty = document.getElementById('difficulty');
var mealregion = document.getElementById('region');
var mealdesc = document.getElementById('desc');
var mealrating = document.getElementById('rating');
var mealreviews = document.getElementById('reviews');
var ingredients = document.getElementById('ingredients');
var mealimage = document.getElementById('imgsource');
var lastindex = -1;
function generateRandomMealindex() {
    var randomindex = Math.floor(Math.random() * meals.length);
    while (lastindex === randomindex) {
        randomindex = Math.floor(Math.random() * meals.length);
    }
    lastindex = randomindex;
    displaymeal(randomindex);
}

function displaymeal(index) {
    var meal = meals[index];

    for (propertyname in meal) {
        if (propertyname === 'imgsource') {
            document.getElementById(propertyname).setAttribute("src", meal[propertyname])
        }
        else if (propertyname === 'ingredients' || propertyname === 'instrucions' || propertyname === 'chefstips') {
            var cartona = '';
            for (var i = 0; i < meal[propertyname].length; i++) {
                cartona += `<li class="bg-light p-2" >${i + 1}   ${meal[propertyname][i]}</li>`
            }
            document.getElementById(propertyname).innerHTML = cartona;
        }

        else if (propertyname === 'isExtended') {
            if (meal[propertyname] == true) {
                document.getElementById(propertyname).classList.add("d-block");
                document.getElementById(propertyname).classList.remove("d-none");
            }
            else {
                document.getElementById(propertyname).classList.add("d-none");
                document.getElementById(propertyname).classList.remove("d-block");

            }
        }
        else if (propertyname === 'nutrition') {
            for (var nutritionname in meal[propertyname]) {
                document.getElementById(nutritionname).innerHTML = meal[propertyname][nutritionname]
            }
        }
        else {
            document.getElementById(propertyname).innerHTML = meal[propertyname];
        }
    }

}

meals.forEach(meal => {
    const totalTime = meal.PrepTime + meal.CookTime;
    meal.isExtended = totalTime > 46; // If total time is greater than 45, set isExtended to true
});