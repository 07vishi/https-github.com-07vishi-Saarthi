"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Heart,
  Share2,
  Clock,
  Users,
  ChefHat,
  Check,
  Flame,
  Play,
  Bookmark,
  ShoppingCart,
  Printer,
  Leaf,
  Drumstick,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const recipes: Record<
  string,
  {
    title: string
    cuisine: string
    image: string
    time: string
    prepTime: string
    cookTime: string
    servings: number
    difficulty: string
    calories: number
    spiceLevel: number
    description: string
    story: string
    isVeg: boolean
    ingredients: { item: string; amount: string }[]
    steps: { instruction: string; tip?: string; time?: string }[]
    culturalNote: string
    nutritionFacts: { label: string; value: string }[]
    pairings: string[]
    videoUrl?: string
  }
> = {
  "1": {
    title: "Butter Chicken",
    cuisine: "Indian",
    image: "/butter-chicken-indian-curry.jpg",
    time: "45 min",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 4,
    difficulty: "Medium",
    calories: 490,
    spiceLevel: 2,
    isVeg: false,
    description:
      "Butter Chicken, or Murgh Makhani, is a beloved Indian dish featuring tender chicken in a rich, creamy tomato-based sauce.",
    story:
      "Created in Delhi in the 1950s by Kundan Lal Gujral at Moti Mahal restaurant, Butter Chicken was born from leftover tandoori chicken. The chef simmered the dry chicken in a tomato gravy enriched with butter and cream, creating what would become one of the world's most popular Indian dishes.",
    ingredients: [
      { item: "Boneless chicken thighs", amount: "500g" },
      { item: "Plain yogurt", amount: "1 cup" },
      { item: "Garam masala", amount: "2 tbsp" },
      { item: "Turmeric powder", amount: "1 tbsp" },
      { item: "Crushed tomatoes", amount: "400g can" },
      { item: "Heavy cream", amount: "1 cup" },
      { item: "Butter", amount: "4 tbsp" },
      { item: "Large onion, diced", amount: "1" },
      { item: "Garlic cloves, minced", amount: "4" },
      { item: "Fresh ginger, grated", amount: "1 inch" },
      { item: "Kashmiri red chili", amount: "1 tsp" },
      { item: "Salt", amount: "To taste" },
      { item: "Fresh cilantro", amount: "For garnish" },
    ],
    steps: [
      {
        instruction: "Marinate chicken in yogurt, garam masala, and turmeric for at least 2 hours.",
        tip: "Overnight marination gives the best flavor",
        time: "2+ hours",
      },
      {
        instruction: "Heat butter in a pan and cook marinated chicken until golden brown.",
        time: "7 min",
      },
      {
        instruction: "Sauté onion until golden, add garlic and ginger until fragrant.",
        time: "5 min",
      },
      {
        instruction: "Add spices and cook for 1 minute until fragrant.",
        time: "1 min",
      },
      {
        instruction: "Pour in crushed tomatoes and simmer for 15 minutes.",
        time: "15 min",
      },
      {
        instruction: "Blend the sauce until smooth, return to pan, add cream.",
        time: "2 min",
      },
      {
        instruction: "Add chicken and simmer for 10 minutes. Garnish with cilantro.",
        time: "10 min",
      },
    ],
    culturalNote:
      "In India, butter chicken is often enjoyed during celebrations and family gatherings. It's traditionally eaten with naan bread, using pieces of bread to scoop up the rich gravy.",
    nutritionFacts: [
      { label: "Calories", value: "490 kcal" },
      { label: "Protein", value: "32g" },
      { label: "Carbs", value: "18g" },
      { label: "Fat", value: "34g" },
    ],
    pairings: ["Garlic Naan", "Basmati Rice", "Cucumber Raita", "Mango Lassi"],
  },
  "2": {
    title: "Pad Thai",
    cuisine: "Thai",
    image: "/pad-thai-noodles-shrimp.jpg",
    time: "30 min",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 2,
    difficulty: "Easy",
    calories: 380,
    spiceLevel: 1,
    isVeg: false,
    description:
      "Pad Thai is Thailand's most famous stir-fried noodle dish, featuring rice noodles with shrimp, eggs, and a perfect balance of sweet, sour, and savory flavors.",
    story:
      "Pad Thai was promoted as a national dish in the 1930s-40s during a time of rising nationalism. The government encouraged citizens to eat rice noodles instead of imported wheat, and Pad Thai became a symbol of Thai identity.",
    ingredients: [
      { item: "Rice noodles", amount: "200g" },
      { item: "Shrimp, peeled", amount: "200g" },
      { item: "Eggs", amount: "2" },
      { item: "Bean sprouts", amount: "1 cup" },
      { item: "Green onions", amount: "3 stalks" },
      { item: "Tamarind paste", amount: "2 tbsp" },
      { item: "Fish sauce", amount: "2 tbsp" },
      { item: "Palm sugar", amount: "2 tbsp" },
      { item: "Crushed peanuts", amount: "1/4 cup" },
      { item: "Lime wedges", amount: "For serving" },
      { item: "Garlic, minced", amount: "3 cloves" },
      { item: "Vegetable oil", amount: "3 tbsp" },
    ],
    steps: [
      {
        instruction: "Soak rice noodles in warm water for 30 minutes until soft.",
        time: "30 min",
      },
      {
        instruction: "Mix tamarind paste, fish sauce, and palm sugar for the sauce.",
        time: "2 min",
      },
      {
        instruction: "Heat oil in a wok, cook shrimp until pink, set aside.",
        time: "3 min",
      },
      {
        instruction: "Scramble eggs in the wok, then add garlic and noodles.",
        time: "3 min",
      },
      {
        instruction: "Add sauce, toss well, then add shrimp and bean sprouts.",
        time: "3 min",
      },
      {
        instruction: "Serve topped with peanuts, green onions, and lime wedges.",
      },
    ],
    culturalNote:
      "Pad Thai is commonly sold by street vendors throughout Thailand. Each vendor has their own secret sauce recipe, and locals often have their favorite stall.",
    nutritionFacts: [
      { label: "Calories", value: "380 kcal" },
      { label: "Protein", value: "22g" },
      { label: "Carbs", value: "45g" },
      { label: "Fat", value: "14g" },
    ],
    pairings: ["Thai Iced Tea", "Som Tam Salad", "Spring Rolls", "Coconut Water"],
  },
  "3": {
    title: "Paella",
    cuisine: "Spanish",
    image: "/spanish-paella-seafood.jpg",
    time: "60 min",
    prepTime: "20 min",
    cookTime: "40 min",
    servings: 6,
    difficulty: "Hard",
    calories: 520,
    spiceLevel: 1,
    isVeg: false,
    description:
      "Paella is Spain's most famous rice dish, originating from Valencia. This seafood version features a beautiful mix of shrimp, mussels, and calamari on saffron-infused rice.",
    story:
      "Paella originated in Valencia in the 19th century, where farmers would cook rice with whatever ingredients were available - usually rabbit, snails, and beans. The seafood version developed in coastal areas and has become internationally famous.",
    ingredients: [
      { item: "Short-grain rice (Bomba)", amount: "2 cups" },
      { item: "Shrimp", amount: "300g" },
      { item: "Mussels", amount: "500g" },
      { item: "Calamari rings", amount: "200g" },
      { item: "Saffron threads", amount: "1 pinch" },
      { item: "Fish stock", amount: "4 cups" },
      { item: "Olive oil", amount: "1/4 cup" },
      { item: "Onion, diced", amount: "1" },
      { item: "Bell peppers", amount: "2" },
      { item: "Garlic cloves", amount: "4" },
      { item: "Tomatoes, grated", amount: "2" },
      { item: "Smoked paprika", amount: "1 tsp" },
      { item: "Lemon wedges", amount: "For serving" },
    ],
    steps: [
      {
        instruction: "Steep saffron in warm fish stock for 10 minutes.",
        time: "10 min",
      },
      {
        instruction: "Heat olive oil in paella pan, cook seafood briefly, set aside.",
        time: "5 min",
      },
      {
        instruction: "Sauté onion and peppers until soft, add garlic and tomatoes.",
        time: "8 min",
      },
      {
        instruction: "Add rice and paprika, stir to coat in oil for 2 minutes.",
        time: "2 min",
      },
      {
        instruction: "Pour in saffron stock, arrange evenly. DO NOT STIR from now.",
        tip: "Never stir paella once the stock is added - this creates the socarrat",
        time: "20 min",
      },
      {
        instruction: "Add seafood on top, cover loosely, cook until rice is done.",
        time: "10 min",
      },
      {
        instruction: "Let rest 5 minutes, serve with lemon wedges.",
      },
    ],
    culturalNote:
      "In Valencia, paella is traditionally cooked outdoors over a wood fire. The most prized part is the 'socarrat' - the crispy caramelized rice at the bottom of the pan.",
    nutritionFacts: [
      { label: "Calories", value: "520 kcal" },
      { label: "Protein", value: "28g" },
      { label: "Carbs", value: "58g" },
      { label: "Fat", value: "18g" },
    ],
    pairings: ["Spanish Sangria", "Gazpacho", "Crusty Bread", "Green Salad"],
  },
  "4": {
    title: "Ramen",
    cuisine: "Japanese",
    image: "/japanese-ramen-noodle-soup.jpg",
    time: "120 min",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: 4,
    difficulty: "Hard",
    calories: 450,
    spiceLevel: 1,
    isVeg: false,
    description:
      "Authentic Japanese ramen features a rich, silky tonkotsu (pork bone) broth with perfectly chewy noodles and traditional toppings.",
    story:
      "Ramen was introduced to Japan by Chinese immigrants in the late 19th century. Each region of Japan developed its own style, with tonkotsu originating in Fukuoka. Today, ramen is considered a quintessential Japanese comfort food.",
    ingredients: [
      { item: "Pork bones", amount: "1 kg" },
      { item: "Fresh ramen noodles", amount: "400g" },
      { item: "Chashu pork belly", amount: "300g" },
      { item: "Soft-boiled eggs", amount: "4" },
      { item: "Green onions", amount: "4 stalks" },
      { item: "Nori sheets", amount: "4" },
      { item: "Garlic cloves", amount: "6" },
      { item: "Ginger", amount: "2 inch piece" },
      { item: "Soy sauce", amount: "4 tbsp" },
      { item: "Sake", amount: "2 tbsp" },
      { item: "Sesame oil", amount: "1 tbsp" },
      { item: "Bamboo shoots", amount: "1/2 cup" },
    ],
    steps: [
      {
        instruction: "Blanch pork bones, then simmer with garlic and ginger for 6-8 hours.",
        tip: "The longer you simmer, the richer and creamier the broth",
        time: "6-8 hours",
      },
      {
        instruction: "Prepare chashu by braising pork belly in soy sauce, sake, and mirin.",
        time: "2 hours",
      },
      {
        instruction: "Make soft-boiled eggs (6 minutes), marinate in soy mixture.",
        time: "6 min + marinating",
      },
      {
        instruction: "Strain broth, season with soy sauce and sesame oil.",
        time: "5 min",
      },
      {
        instruction: "Cook fresh noodles according to package directions.",
        time: "2-3 min",
      },
      {
        instruction: "Assemble: noodles, broth, sliced chashu, egg, green onions, nori.",
      },
    ],
    culturalNote:
      "In Japan, it's perfectly acceptable - even encouraged - to slurp your noodles loudly. This aerates the broth and enhances the flavor while showing appreciation for the meal.",
    nutritionFacts: [
      { label: "Calories", value: "450 kcal" },
      { label: "Protein", value: "28g" },
      { label: "Carbs", value: "42g" },
      { label: "Fat", value: "20g" },
    ],
    pairings: ["Gyoza", "Japanese Beer", "Pickled Ginger", "Edamame"],
  },
  "5": {
    title: "Paneer Tikka Masala",
    cuisine: "Indian",
    image: "/paneer-tikka-masala-curry.jpg",
    time: "40 min",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 4,
    difficulty: "Medium",
    calories: 420,
    spiceLevel: 2,
    isVeg: true,
    description:
      "Paneer Tikka Masala features cubes of grilled Indian cottage cheese in a rich, creamy tomato-based gravy with aromatic spices.",
    story:
      "This vegetarian dish evolved from the popular chicken tikka masala, adapted for India's large vegetarian population. Paneer has been a staple protein source in Indian cuisine for centuries, particularly in North India.",
    ingredients: [
      { item: "Paneer, cubed", amount: "400g" },
      { item: "Yogurt", amount: "1/2 cup" },
      { item: "Cream", amount: "1/2 cup" },
      { item: "Tomato puree", amount: "1 cup" },
      { item: "Onion, diced", amount: "1 large" },
      { item: "Ginger-garlic paste", amount: "2 tbsp" },
      { item: "Garam masala", amount: "1 tbsp" },
      { item: "Kashmiri red chili", amount: "1 tsp" },
      { item: "Cumin seeds", amount: "1 tsp" },
      { item: "Butter", amount: "3 tbsp" },
      { item: "Kasuri methi", amount: "1 tbsp" },
      { item: "Fresh cilantro", amount: "For garnish" },
    ],
    steps: [
      {
        instruction: "Marinate paneer in yogurt and spices for 30 minutes.",
        time: "30 min",
      },
      {
        instruction: "Grill or pan-fry paneer until charred spots appear.",
        time: "8 min",
      },
      {
        instruction: "Sauté onions in butter until golden, add ginger-garlic paste.",
        time: "6 min",
      },
      {
        instruction: "Add tomato puree and spices, cook until oil separates.",
        time: "8 min",
      },
      {
        instruction: "Add cream and kasuri methi, simmer for 5 minutes.",
        time: "5 min",
      },
      {
        instruction: "Add grilled paneer, garnish with cilantro and serve.",
      },
    ],
    culturalNote:
      "Paneer is considered a complete protein in vegetarian Indian cuisine. The dish is often served at weddings and celebrations, representing the richness of Indian hospitality.",
    nutritionFacts: [
      { label: "Calories", value: "420 kcal" },
      { label: "Protein", value: "18g" },
      { label: "Carbs", value: "16g" },
      { label: "Fat", value: "32g" },
    ],
    pairings: ["Garlic Naan", "Jeera Rice", "Onion Salad", "Sweet Lassi"],
  },
  "6": {
    title: "Vegetable Biryani",
    cuisine: "Indian",
    image: "/vegetable-biryani-rice.jpg",
    time: "50 min",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 6,
    difficulty: "Medium",
    calories: 380,
    spiceLevel: 2,
    isVeg: true,
    description:
      "Vegetable Biryani is a fragrant rice dish layered with spiced vegetables, fried onions, and aromatic herbs, cooked using the traditional dum method.",
    story:
      "Biryani has royal origins, developed in the Mughal kitchens of India. The vegetable version became popular as a way to enjoy this elaborate dish while respecting vegetarian traditions, especially in South India.",
    ingredients: [
      { item: "Basmati rice", amount: "2 cups" },
      { item: "Mixed vegetables", amount: "2 cups" },
      { item: "Onions, sliced", amount: "2 large" },
      { item: "Yogurt", amount: "1/2 cup" },
      { item: "Biryani masala", amount: "2 tbsp" },
      { item: "Saffron in milk", amount: "1/4 cup" },
      { item: "Ghee", amount: "4 tbsp" },
      { item: "Whole spices", amount: "1 tbsp" },
      { item: "Mint leaves", amount: "1/4 cup" },
      { item: "Cilantro", amount: "1/4 cup" },
      { item: "Green chilies", amount: "3" },
      { item: "Fried onions", amount: "1/2 cup" },
    ],
    steps: [
      {
        instruction: "Soak basmati rice for 30 minutes, then parboil until 70% cooked.",
        time: "30 min",
      },
      {
        instruction: "Cook vegetables with yogurt and biryani masala until tender.",
        time: "10 min",
      },
      {
        instruction: "Fry onions until deep golden brown for garnish.",
        time: "10 min",
      },
      {
        instruction: "Layer vegetables and rice in a heavy pot, add saffron milk.",
        time: "5 min",
      },
      {
        instruction: "Seal with dough or tight lid, cook on low heat (dum).",
        tip: "The dum process steams the rice to perfection",
        time: "20 min",
      },
      {
        instruction: "Rest for 5 minutes, then gently mix and serve with raita.",
      },
    ],
    culturalNote:
      "Biryani is traditionally served at celebrations and Friday prayers. The word 'biryani' comes from Persian, reflecting the Mughal influence on Indian cuisine.",
    nutritionFacts: [
      { label: "Calories", value: "380 kcal" },
      { label: "Protein", value: "9g" },
      { label: "Carbs", value: "62g" },
      { label: "Fat", value: "12g" },
    ],
    pairings: ["Raita", "Mirchi Ka Salan", "Papad", "Gulab Jamun"],
  },
  "7": {
    title: "Margherita Pizza",
    cuisine: "Italian",
    image: "/margherita-pizza-fresh-basil.jpg",
    time: "25 min",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 2,
    difficulty: "Easy",
    calories: 320,
    spiceLevel: 0,
    isVeg: true,
    description:
      "The classic Margherita pizza features a thin, crispy crust topped with San Marzano tomatoes, fresh mozzarella, basil, and olive oil.",
    story:
      "Legend has it that pizza Margherita was created in 1889 to honor Queen Margherita of Italy. The toppings - tomato, mozzarella, and basil - represent the colors of the Italian flag.",
    ingredients: [
      { item: "Pizza dough", amount: "250g" },
      { item: "San Marzano tomatoes", amount: "1 cup" },
      { item: "Fresh mozzarella", amount: "150g" },
      { item: "Fresh basil leaves", amount: "10-12" },
      { item: "Extra virgin olive oil", amount: "2 tbsp" },
      { item: "Garlic clove", amount: "1" },
      { item: "Sea salt", amount: "To taste" },
      { item: "Black pepper", amount: "To taste" },
    ],
    steps: [
      {
        instruction: "Preheat oven to highest setting (250°C/500°F) with pizza stone.",
        time: "30 min",
      },
      {
        instruction: "Crush tomatoes with salt and a touch of garlic.",
        time: "2 min",
      },
      {
        instruction: "Stretch dough into a thin circle on floured surface.",
        time: "5 min",
      },
      {
        instruction: "Spread tomato sauce, leaving a border for the crust.",
        time: "2 min",
      },
      {
        instruction: "Tear mozzarella and distribute evenly, drizzle with olive oil.",
        time: "2 min",
      },
      {
        instruction: "Bake until crust is golden and cheese bubbles (8-10 minutes).",
        time: "8-10 min",
      },
      {
        instruction: "Add fresh basil immediately after removing from oven.",
      },
    ],
    culturalNote:
      "True Neapolitan pizza has strict regulations - it must be made with specific ingredients and cooked in a wood-fired oven. The art of Neapolitan pizza-making is UNESCO recognized.",
    nutritionFacts: [
      { label: "Calories", value: "320 kcal" },
      { label: "Protein", value: "14g" },
      { label: "Carbs", value: "38g" },
      { label: "Fat", value: "12g" },
    ],
    pairings: ["Italian Red Wine", "Arugula Salad", "Tiramisu", "Limoncello"],
  },
  "8": {
    title: "Thai Green Curry (Veg)",
    cuisine: "Thai",
    image: "/thai-green-curry-vegetables.jpg",
    time: "35 min",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    difficulty: "Medium",
    calories: 290,
    spiceLevel: 3,
    isVeg: true,
    description:
      "A fragrant Thai green curry made with coconut milk, tofu, and seasonal vegetables, featuring the distinctive heat of green chilies.",
    story:
      "Green curry (Gaeng Khiao Wan) gets its color from green chilies and Thai basil. While traditionally made with meat, this vegetarian version has become popular worldwide as Thai cuisine gained international recognition.",
    ingredients: [
      { item: "Firm tofu, cubed", amount: "300g" },
      { item: "Coconut milk", amount: "400ml" },
      { item: "Green curry paste", amount: "3 tbsp" },
      { item: "Mixed vegetables", amount: "2 cups" },
      { item: "Thai basil", amount: "1 cup" },
      { item: "Bamboo shoots", amount: "1/2 cup" },
      { item: "Fish sauce (veg substitute)", amount: "2 tbsp" },
      { item: "Palm sugar", amount: "1 tbsp" },
      { item: "Kaffir lime leaves", amount: "4" },
      { item: "Thai eggplant", amount: "1 cup" },
      { item: "Red chili", amount: "For garnish" },
    ],
    steps: [
      {
        instruction: "Heat a portion of coconut cream and fry curry paste until fragrant.",
        time: "3 min",
      },
      {
        instruction: "Add tofu and cook until lightly golden.",
        time: "5 min",
      },
      {
        instruction: "Pour in remaining coconut milk, add kaffir lime leaves.",
        time: "2 min",
      },
      {
        instruction: "Add vegetables starting with harder ones, simmer until tender.",
        time: "10 min",
      },
      {
        instruction: "Season with fish sauce substitute and palm sugar.",
        time: "2 min",
      },
      {
        instruction: "Finish with Thai basil, serve over jasmine rice.",
      },
    ],
    culturalNote:
      "In Thailand, curries are eaten daily and are considered a humble, everyday food despite their complex flavors. The balance of sweet, salty, sour, and spicy is fundamental to Thai cooking.",
    nutritionFacts: [
      { label: "Calories", value: "290 kcal" },
      { label: "Protein", value: "12g" },
      { label: "Carbs", value: "18g" },
      { label: "Fat", value: "20g" },
    ],
    pairings: ["Jasmine Rice", "Thai Iced Tea", "Papaya Salad", "Mango Sticky Rice"],
  },
  "9": {
    title: "Falafel Wrap",
    cuisine: "Middle Eastern",
    image: "/falafel-wrap-hummus.jpg",
    time: "30 min",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 2,
    difficulty: "Easy",
    calories: 340,
    spiceLevel: 1,
    isVeg: true,
    description:
      "Crispy, golden falafel made from chickpeas and herbs, wrapped in warm pita with creamy tahini sauce, fresh vegetables, and pickles.",
    story:
      "Falafel's origins are debated between Egypt, Palestine, and Lebanon. What's certain is that this humble street food has become one of the world's most popular vegetarian dishes, beloved for its crispy exterior and herb-filled interior.",
    ingredients: [
      { item: "Dried chickpeas (soaked)", amount: "2 cups" },
      { item: "Fresh parsley", amount: "1 cup" },
      { item: "Fresh cilantro", amount: "1/2 cup" },
      { item: "Onion", amount: "1 medium" },
      { item: "Garlic cloves", amount: "4" },
      { item: "Cumin", amount: "1 tsp" },
      { item: "Coriander", amount: "1 tsp" },
      { item: "Pita bread", amount: "2" },
      { item: "Tahini sauce", amount: "1/4 cup" },
      { item: "Tomatoes", amount: "1" },
      { item: "Cucumber", amount: "1" },
      { item: "Pickled turnips", amount: "1/4 cup" },
    ],
    steps: [
      {
        instruction: "Soak dried chickpeas overnight (do not use canned).",
        tip: "Using dried chickpeas is essential for proper texture",
        time: "8+ hours",
      },
      {
        instruction: "Blend chickpeas with herbs, onion, garlic, and spices until coarse.",
        time: "3 min",
      },
      {
        instruction: "Form mixture into small patties and refrigerate for 30 minutes.",
        time: "30 min",
      },
      {
        instruction: "Deep fry or bake falafel until golden brown and crispy.",
        time: "8-10 min",
      },
      {
        instruction: "Warm pita bread, spread with tahini sauce.",
        time: "2 min",
      },
      {
        instruction: "Fill with falafel, vegetables, and pickles. Roll tightly.",
      },
    ],
    culturalNote:
      "In the Middle East, falafel is often eaten for breakfast and is a cornerstone of vegetarian street food culture. Each country has its own variation - Egyptian ta'amiya uses fava beans instead of chickpeas.",
    nutritionFacts: [
      { label: "Calories", value: "340 kcal" },
      { label: "Protein", value: "14g" },
      { label: "Carbs", value: "42g" },
      { label: "Fat", value: "14g" },
    ],
    pairings: ["Hummus", "Tabbouleh", "Mint Lemonade", "Baklava"],
  },
  "10": {
    title: "Grilled Salmon",
    cuisine: "Japanese",
    image: "/grilled-salmon-teriyaki.jpg",
    time: "25 min",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 2,
    difficulty: "Easy",
    calories: 360,
    spiceLevel: 0,
    isVeg: false,
    description:
      "Perfectly glazed teriyaki salmon with a caramelized exterior and tender, flaky interior, garnished with sesame seeds and green onions.",
    story:
      "Teriyaki is a Japanese cooking technique where foods are broiled or grilled with a glaze of soy sauce, mirin, and sugar. The word comes from 'teri' (luster) and 'yaki' (grill), describing the shine the glaze gives.",
    ingredients: [
      { item: "Salmon fillets", amount: "2 pieces" },
      { item: "Soy sauce", amount: "1/4 cup" },
      { item: "Mirin", amount: "2 tbsp" },
      { item: "Sake", amount: "2 tbsp" },
      { item: "Brown sugar", amount: "2 tbsp" },
      { item: "Garlic, minced", amount: "2 cloves" },
      { item: "Ginger, grated", amount: "1 tsp" },
      { item: "Sesame seeds", amount: "1 tbsp" },
      { item: "Green onions", amount: "2 stalks" },
      { item: "Vegetable oil", amount: "1 tbsp" },
    ],
    steps: [
      {
        instruction: "Mix soy sauce, mirin, sake, sugar, garlic, and ginger for sauce.",
        time: "2 min",
      },
      {
        instruction: "Marinate salmon in half the sauce for 15 minutes.",
        time: "15 min",
      },
      {
        instruction: "Heat oil in a pan over medium-high heat.",
        time: "2 min",
      },
      {
        instruction: "Cook salmon skin-side up first for 4 minutes until golden.",
        time: "4 min",
      },
      {
        instruction: "Flip, add remaining sauce, cook 3-4 minutes more.",
        time: "4 min",
      },
      {
        instruction: "Garnish with sesame seeds and green onions. Serve immediately.",
      },
    ],
    culturalNote:
      "In Japan, salmon wasn't traditionally eaten raw until the 1980s when Norwegian salmon was introduced. Now it's one of the most popular fish in Japanese cuisine, both raw and cooked.",
    nutritionFacts: [
      { label: "Calories", value: "360 kcal" },
      { label: "Protein", value: "34g" },
      { label: "Carbs", value: "12g" },
      { label: "Fat", value: "18g" },
    ],
    pairings: ["Steamed Rice", "Miso Soup", "Pickled Ginger", "Green Tea"],
  },
}

export function RecipeDetail({ id }: { id: string }) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [activeTab, setActiveTab] = useState<"ingredients" | "instructions" | "nutrition">("ingredients")
  const [servingsMultiplier, setServingsMultiplier] = useState(1)

  const recipe = recipes[id] || recipes["1"]

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const progress = (completedSteps.length / recipe.steps.length) * 100

  return (
    <div className="flex flex-col bg-background pb-6">
      {/* Hero Image */}
      <div className="relative h-[280px]">
        <img src={recipe.image || "/placeholder.svg"} alt={recipe.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* Navigation */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <Link href="/recipes">
            <Button variant="ghost" size="icon" className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30">
              <ArrowLeft className="h-5 w-5 text-white" />
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"
              onClick={() => setIsSaved(!isSaved)}
            >
              <Bookmark className={cn("h-5 w-5", isSaved ? "fill-secondary text-secondary" : "text-white")} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={cn("h-5 w-5", isLiked ? "fill-accent text-accent" : "text-white")} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30">
              <Share2 className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>

        {/* Video Button (if available) */}
        {recipe.videoUrl && (
          <Button className="absolute bottom-20 right-4 rounded-full bg-orange shadow-lg">
            <Play className="mr-2 h-4 w-4" />
            Watch Video
          </Button>
        )}

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge className="rounded-full bg-orange text-white">{recipe.cuisine}</Badge>
            <Badge
              className={cn(
                "rounded-full flex items-center gap-1",
                recipe.isVeg ? "bg-green-600 text-white" : "bg-red-600 text-white",
              )}
            >
              {recipe.isVeg ? <Leaf className="h-3 w-3" /> : <Drumstick className="h-3 w-3" />}
              {recipe.isVeg ? "Veg" : "Non-Veg"}
            </Badge>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white">{recipe.title}</h1>
          <div className="mt-1 flex items-center gap-2">
            {/* Spice Level */}
            <div className="flex items-center gap-0.5">
              {[...Array(3)].map((_, i) => (
                <Flame
                  key={i}
                  className={cn("h-4 w-4", i < recipe.spiceLevel ? "fill-orange text-orange" : "text-white/30")}
                />
              ))}
            </div>
            <span className="text-xs text-white/80">
              {recipe.spiceLevel === 0
                ? "No Spice"
                : recipe.spiceLevel === 1
                  ? "Mild"
                  : recipe.spiceLevel === 2
                    ? "Medium"
                    : "Spicy"}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 p-4">
        {/* Quick Info */}
        <div className="grid grid-cols-4 gap-2">
          <Card className="border-2 border-border">
            <CardContent className="flex flex-col items-center p-3">
              <Clock className="h-5 w-5 text-primary mb-1" />
              <span className="text-xs text-muted-foreground">Total</span>
              <span className="text-sm font-semibold text-foreground">{recipe.time}</span>
            </CardContent>
          </Card>
          <Card className="border-2 border-border">
            <CardContent className="flex flex-col items-center p-3">
              <Users className="h-5 w-5 text-secondary mb-1" />
              <span className="text-xs text-muted-foreground">Serves</span>
              <span className="text-sm font-semibold text-foreground">{recipe.servings * servingsMultiplier}</span>
            </CardContent>
          </Card>
          <Card className="border-2 border-border">
            <CardContent className="flex flex-col items-center p-3">
              <ChefHat className="h-5 w-5 text-orange mb-1" />
              <span className="text-xs text-muted-foreground">Level</span>
              <span className="text-sm font-semibold text-foreground">{recipe.difficulty}</span>
            </CardContent>
          </Card>
          <Card className="border-2 border-border">
            <CardContent className="flex flex-col items-center p-3">
              <Flame className="h-5 w-5 text-earth-brown mb-1" />
              <span className="text-xs text-muted-foreground">Cal</span>
              <span className="text-sm font-semibold text-foreground">{recipe.calories}</span>
            </CardContent>
          </Card>
        </div>

        {/* Story */}
        <Card className="border-2 border-orange/30 bg-orange/5">
          <CardContent className="p-4">
            <h2 className="font-serif font-semibold text-foreground mb-2">The Story</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{recipe.story}</p>
          </CardContent>
        </Card>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-border pb-2">
          {(["ingredients", "instructions", "nutrition"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium capitalize transition-all",
                activeTab === tab ? "bg-orange text-white" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "ingredients" && (
          <>
            {/* Servings Adjuster */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Adjust servings:</span>
              <div className="flex items-center gap-2">
                {[0.5, 1, 2, 3].map((mult) => (
                  <button
                    key={mult}
                    onClick={() => setServingsMultiplier(mult)}
                    className={cn(
                      "h-8 w-8 rounded-full text-sm font-medium transition-all",
                      servingsMultiplier === mult
                        ? "bg-primary text-primary-foreground"
                        : "border-2 border-border text-foreground hover:border-primary",
                    )}
                  >
                    {mult}x
                  </button>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-serif text-lg font-semibold text-foreground">Ingredients</h2>
                  <Button variant="ghost" size="sm" className="text-primary h-8">
                    <ShoppingCart className="mr-1 h-4 w-4" />
                    Add to List
                  </Button>
                </div>
                <ul className="flex flex-col gap-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        <span className="text-foreground">{ingredient.item}</span>
                      </div>
                      <span className="font-medium text-muted-foreground">
                        {servingsMultiplier !== 1 && ingredient.amount.match(/^\d/)
                          ? `${Number.parseFloat(ingredient.amount) * servingsMultiplier}${ingredient.amount.replace(/[\d.]+/, "")}`
                          : ingredient.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "instructions" && (
          <>
            {/* Progress Bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-sm font-medium text-foreground">
                {completedSteps.length}/{recipe.steps.length}
              </span>
            </div>

            {/* Steps */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-lg font-semibold text-foreground">Instructions</h2>
                  <Button variant="ghost" size="sm" className="text-muted-foreground h-8">
                    <Printer className="mr-1 h-4 w-4" />
                    Print
                  </Button>
                </div>
                <ol className="flex flex-col gap-4">
                  {recipe.steps.map((step, index) => (
                    <li key={index} className="flex gap-3">
                      <button
                        onClick={() => toggleStep(index)}
                        className={cn(
                          "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all",
                          completedSteps.includes(index)
                            ? "bg-primary text-primary-foreground"
                            : "border-2 border-border text-muted-foreground hover:border-primary",
                        )}
                      >
                        {completedSteps.includes(index) ? <Check className="h-4 w-4" /> : index + 1}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {step.time && (
                            <Badge
                              variant="secondary"
                              className="rounded-full bg-teal-light text-foreground text-[10px]"
                            >
                              <Clock className="mr-0.5 h-2.5 w-2.5" />
                              {step.time}
                            </Badge>
                          )}
                        </div>
                        <p
                          className={cn(
                            "text-sm leading-relaxed",
                            completedSteps.includes(index) ? "text-muted-foreground line-through" : "text-foreground",
                          )}
                        >
                          {step.instruction}
                        </p>
                        {step.tip && (
                          <p className="mt-2 text-xs text-primary bg-primary/5 rounded-lg p-2 border border-primary/20">
                            Tip: {step.tip}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "nutrition" && (
          <>
            {/* Nutrition Facts */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Nutrition Facts</h2>
                <p className="text-xs text-muted-foreground mb-3">Per serving</p>
                <div className="flex flex-col gap-2">
                  {recipe.nutritionFacts.map((fact, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <span className="text-sm text-foreground">{fact.label}</span>
                      <span className="font-medium text-foreground">{fact.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pairings */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Perfect Pairings</h2>
                <div className="flex flex-wrap gap-2">
                  {recipe.pairings.map((pairing, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="rounded-full bg-secondary/20 text-secondary-foreground px-3 py-1"
                    >
                      {pairing}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Cultural Note */}
        <Card className="border-2 border-secondary bg-secondary/10">
          <CardContent className="p-4">
            <h2 className="mb-2 font-serif font-semibold text-secondary-foreground">Cultural Note</h2>
            <p className="text-sm text-foreground leading-relaxed">{recipe.culturalNote}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
