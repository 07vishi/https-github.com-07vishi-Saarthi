"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Clock, Users, ChefHat, Search, Filter, Star, Heart, Flame, Leaf, Drumstick } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const recipes = [
  {
    id: "1",
    title: "Butter Chicken",
    cuisine: "Indian",
    image: "/butter-chicken-indian-curry.jpg",
    time: "45 min",
    servings: 4,
    difficulty: "Medium",
    rating: 4.8,
    reviews: 2340,
    calories: 490,
    spiceLevel: 2,
    description: "Creamy tomato-based curry with tender chicken",
    tags: ["Popular", "Curry"],
    isVeg: false,
  },
  {
    id: "2",
    title: "Pad Thai",
    cuisine: "Thai",
    image: "/pad-thai-noodles-shrimp.jpg",
    time: "30 min",
    servings: 2,
    difficulty: "Easy",
    rating: 4.7,
    reviews: 1890,
    calories: 380,
    spiceLevel: 1,
    description: "Classic stir-fried noodles with shrimp",
    tags: ["Quick", "Noodles"],
    isVeg: false,
  },
  {
    id: "3",
    title: "Paella",
    cuisine: "Spanish",
    image: "/spanish-paella-seafood.jpg",
    time: "60 min",
    servings: 6,
    difficulty: "Hard",
    rating: 4.9,
    reviews: 1560,
    calories: 520,
    spiceLevel: 1,
    description: "Traditional saffron rice with seafood",
    tags: ["Festive", "Seafood"],
    isVeg: false,
  },
  {
    id: "4",
    title: "Ramen",
    cuisine: "Japanese",
    image: "/japanese-ramen-noodle-soup.jpg",
    time: "120 min",
    servings: 4,
    difficulty: "Hard",
    rating: 4.8,
    reviews: 2100,
    calories: 450,
    spiceLevel: 1,
    description: "Rich pork broth with handmade noodles",
    tags: ["Comfort", "Soup"],
    isVeg: false,
  },
  {
    id: "5",
    title: "Paneer Tikka Masala",
    cuisine: "Indian",
    image: "/paneer-tikka-masala-curry.jpg",
    time: "40 min",
    servings: 4,
    difficulty: "Medium",
    rating: 4.9,
    reviews: 3200,
    calories: 420,
    spiceLevel: 2,
    description: "Grilled cottage cheese in rich tomato gravy",
    tags: ["Popular", "Curry"],
    isVeg: true,
  },
  {
    id: "6",
    title: "Vegetable Biryani",
    cuisine: "Indian",
    image: "/vegetable-biryani-rice.jpg",
    time: "50 min",
    servings: 6,
    difficulty: "Medium",
    rating: 4.7,
    reviews: 2800,
    calories: 380,
    spiceLevel: 2,
    description: "Fragrant basmati rice with mixed vegetables",
    tags: ["Festive", "Rice"],
    isVeg: true,
  },
  {
    id: "7",
    title: "Margherita Pizza",
    cuisine: "Italian",
    image: "/margherita-pizza-fresh-basil.jpg",
    time: "25 min",
    servings: 2,
    difficulty: "Easy",
    rating: 4.6,
    reviews: 1950,
    calories: 320,
    spiceLevel: 0,
    description: "Classic pizza with tomato, mozzarella & basil",
    tags: ["Quick", "Italian"],
    isVeg: true,
  },
  {
    id: "8",
    title: "Thai Green Curry (Veg)",
    cuisine: "Thai",
    image: "/thai-green-curry-vegetables.jpg",
    time: "35 min",
    servings: 4,
    difficulty: "Medium",
    rating: 4.5,
    reviews: 1420,
    calories: 290,
    spiceLevel: 3,
    description: "Coconut curry with tofu and vegetables",
    tags: ["Spicy", "Curry"],
    isVeg: true,
  },
  {
    id: "9",
    title: "Falafel Wrap",
    cuisine: "Middle Eastern",
    image: "/falafel-wrap-hummus.jpg",
    time: "30 min",
    servings: 2,
    difficulty: "Easy",
    rating: 4.7,
    reviews: 1680,
    calories: 340,
    spiceLevel: 1,
    description: "Crispy chickpea balls with tahini sauce",
    tags: ["Quick", "Healthy"],
    isVeg: true,
  },
  {
    id: "10",
    title: "Grilled Salmon",
    cuisine: "Japanese",
    image: "/grilled-salmon-teriyaki.jpg",
    time: "25 min",
    servings: 2,
    difficulty: "Easy",
    rating: 4.8,
    reviews: 2250,
    calories: 360,
    spiceLevel: 0,
    description: "Teriyaki glazed salmon with sesame",
    tags: ["Healthy", "Quick"],
    isVeg: false,
  },
]

const cuisineFilters = ["All", "Indian", "Thai", "Japanese", "Spanish", "Italian", "Middle Eastern"]
const difficultyFilters = ["All", "Easy", "Medium", "Hard"]
const dietFilters = ["All", "Veg", "Non-Veg"]

export function RecipesList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCuisine, setSelectedCuisine] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [selectedDiet, setSelectedDiet] = useState("All")
  const [likedRecipes, setLikedRecipes] = useState<string[]>([])

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCuisine = selectedCuisine === "All" || recipe.cuisine === selectedCuisine
    const matchesDifficulty = selectedDifficulty === "All" || recipe.difficulty === selectedDifficulty
    const matchesDiet =
      selectedDiet === "All" ||
      (selectedDiet === "Veg" && recipe.isVeg) ||
      (selectedDiet === "Non-Veg" && !recipe.isVeg)
    return matchesSearch && matchesCuisine && matchesDifficulty && matchesDiet
  })

  const vegRecipes = filteredRecipes.filter((r) => r.isVeg)
  const nonVegRecipes = filteredRecipes.filter((r) => !r.isVeg)

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    setLikedRecipes((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]))
  }

  const RecipeCard = ({ recipe, isFeatured = false }: { recipe: (typeof recipes)[0]; isFeatured?: boolean }) => (
    <Link href={`/recipes/${recipe.id}`}>
      <Card
        className={cn(
          "overflow-hidden border-2 transition-all hover:shadow-lg",
          isFeatured
            ? "border-orange/30 bg-gradient-to-br from-orange/5 to-transparent"
            : "border-border hover:border-orange/50",
        )}
      >
        {isFeatured ? (
          // Featured card layout
          <>
            <div className="relative h-[180px]">
              <img src={recipe.image || "/placeholder.svg"} alt={recipe.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <Badge className="absolute top-3 left-3 rounded-full bg-orange text-white">Featured</Badge>
              <Badge
                className={cn(
                  "absolute top-3 left-24 rounded-full flex items-center gap-1",
                  recipe.isVeg ? "bg-green-600 text-white" : "bg-red-600 text-white",
                )}
              >
                {recipe.isVeg ? <Leaf className="h-3 w-3" /> : <Drumstick className="h-3 w-3" />}
                {recipe.isVeg ? "Veg" : "Non-Veg"}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/30"
                onClick={(e) => toggleLike(recipe.id, e)}
              >
                <Heart
                  className={cn("h-5 w-5", likedRecipes.includes(recipe.id) ? "fill-accent text-accent" : "text-white")}
                />
              </Button>
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className="rounded-full bg-card/90 text-card-foreground text-[10px]">{recipe.cuisine}</Badge>
                  <div className="flex items-center gap-0.5 text-white">
                    <Star className="h-3 w-3 fill-secondary text-secondary" />
                    <span className="text-xs">{recipe.rating}</span>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-white">{recipe.title}</h3>
                <p className="text-sm text-white/80">{recipe.description}</p>
              </div>
            </div>
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {recipe.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {recipe.servings} servings
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="h-4 w-4" />
                    {recipe.calories} cal
                  </span>
                </div>
                <Badge
                  variant="secondary"
                  className={cn(
                    "rounded-full",
                    recipe.difficulty === "Easy" && "bg-primary/10 text-primary",
                    recipe.difficulty === "Medium" && "bg-secondary/20 text-secondary-foreground",
                    recipe.difficulty === "Hard" && "bg-orange/10 text-orange",
                  )}
                >
                  {recipe.difficulty}
                </Badge>
              </div>
            </CardContent>
          </>
        ) : (
          // Regular card layout
          <div className="flex">
            <div className="relative h-[120px] w-[120px] flex-shrink-0">
              <img src={recipe.image || "/placeholder.svg"} alt={recipe.title} className="h-full w-full object-cover" />
              <div
                className={cn(
                  "absolute top-1 left-1 h-5 w-5 rounded-full flex items-center justify-center",
                  recipe.isVeg ? "bg-green-600" : "bg-red-600",
                )}
              >
                {recipe.isVeg ? <Leaf className="h-3 w-3 text-white" /> : <Drumstick className="h-3 w-3 text-white" />}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-1 right-1 h-7 w-7 rounded-full bg-card/80 hover:bg-card"
                onClick={(e) => toggleLike(recipe.id, e)}
              >
                <Heart
                  className={cn(
                    "h-4 w-4",
                    likedRecipes.includes(recipe.id) ? "fill-accent text-accent" : "text-muted-foreground",
                  )}
                />
              </Button>
            </div>
            <CardContent className="flex flex-1 flex-col justify-between p-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary" className="rounded-full bg-orange/10 text-orange text-[10px]">
                    {recipe.cuisine}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "rounded-full text-[10px]",
                      recipe.isVeg ? "bg-green-600/10 text-green-600" : "bg-red-600/10 text-red-600",
                    )}
                  >
                    {recipe.isVeg ? "Veg" : "Non-Veg"}
                  </Badge>
                  <div className="flex items-center gap-0.5">
                    <Star className="h-3 w-3 fill-secondary text-secondary" />
                    <span className="text-xs text-foreground">{recipe.rating}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">{recipe.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{recipe.description}</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {recipe.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <ChefHat className="h-3 w-3" />
                    {recipe.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(3)].map((_, i) => (
                    <Flame
                      key={i}
                      className={cn(
                        "h-3 w-3",
                        i < recipe.spiceLevel ? "fill-orange text-orange" : "text-muted-foreground/30",
                      )}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </div>
        )}
      </Card>
    </Link>
  )

  return (
    <div className="flex flex-col bg-background pb-4">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="font-serif text-xl font-semibold text-foreground">World Recipes</h1>
            <p className="text-xs text-muted-foreground">Cook authentic dishes at home</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search recipes..."
            className="h-11 rounded-2xl border-2 border-border bg-background pl-11 text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
        </div>

        <div className="flex gap-2 mb-3">
          {dietFilters.map((diet) => (
            <button
              key={diet}
              onClick={() => setSelectedDiet(diet)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
                selectedDiet === diet
                  ? diet === "Veg"
                    ? "bg-green-600 text-white"
                    : diet === "Non-Veg"
                      ? "bg-red-600 text-white"
                      : "bg-primary text-primary-foreground"
                  : "border-2 border-border bg-card text-foreground hover:border-primary/50",
              )}
            >
              {diet === "Veg" && <Leaf className="h-4 w-4" />}
              {diet === "Non-Veg" && <Drumstick className="h-4 w-4" />}
              {diet}
            </button>
          ))}
        </div>

        {/* Cuisine Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {cuisineFilters.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => setSelectedCuisine(cuisine)}
              className={cn(
                "flex-shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                selectedCuisine === cuisine
                  ? "bg-orange text-white"
                  : "border-2 border-border bg-card text-foreground hover:border-orange/50",
              )}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </header>

      {/* Difficulty Filter */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <p className="text-sm text-muted-foreground">
          {filteredRecipes.length} recipes found
          {selectedDiet !== "All" && (
            <span className={cn("ml-1", selectedDiet === "Veg" ? "text-green-600" : "text-red-600")}>
              ({selectedDiet})
            </span>
          )}
        </p>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="text-sm bg-card border border-border rounded-lg px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {difficultyFilters.map((diff) => (
              <option key={diff} value={diff}>
                {diff === "All" ? "All Levels" : diff}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Featured Recipe */}
      {filteredRecipes.length > 0 && (
        <div className="p-4">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Chef's Pick</h2>
          <RecipeCard recipe={filteredRecipes[0]} isFeatured />
        </div>
      )}

      {selectedDiet === "All" ? (
        // Show separate sections for Veg and Non-Veg
        <>
          {/* Vegetarian Section */}
          {vegRecipes.length > 0 && (
            <div className="px-4 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-full bg-green-600/10 flex items-center justify-center">
                  <Leaf className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-foreground">Vegetarian</h2>
                  <p className="text-xs text-muted-foreground">{vegRecipes.length} plant-based recipes</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {vegRecipes.slice(selectedDiet === "All" ? 0 : 1).map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          )}

          {/* Non-Vegetarian Section */}
          {nonVegRecipes.length > 0 && (
            <div className="px-4 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-full bg-red-600/10 flex items-center justify-center">
                  <Drumstick className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-foreground">Non-Vegetarian</h2>
                  <p className="text-xs text-muted-foreground">{nonVegRecipes.length} meat & seafood recipes</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {nonVegRecipes.slice(selectedDiet === "All" ? 0 : 1).map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        // Show filtered list without sections
        <div className="px-4">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-3">
            {selectedDiet === "Veg" ? "Vegetarian Recipes" : "Non-Vegetarian Recipes"}
          </h2>
          <div className="flex flex-col gap-3">
            {filteredRecipes.slice(1).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredRecipes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <ChefHat className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-1">No recipes found</h3>
          <p className="text-sm text-muted-foreground text-center">Try adjusting your filters or search query</p>
          <Button
            variant="outline"
            className="mt-4 bg-transparent"
            onClick={() => {
              setSearchQuery("")
              setSelectedCuisine("All")
              setSelectedDifficulty("All")
              setSelectedDiet("All")
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  )
}
