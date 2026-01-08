"use client"

import { useState } from "react"
import { ArrowLeft, Star, SlidersHorizontal, Flame } from "lucide-react"
import { getItemsByCategory, getCategoryById } from "@/lib/menu-data"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function MenuPage({ category, onNavigate }) {
  const categoryData = getCategoryById(category)
  const allItems = getItemsByCategory(category)
  const [dietaryFilter, setDietaryFilter] = useState([])
  const [spiceFilter, setSpiceFilter] = useState(null)
  const [sortBy, setSortBy] = useState("popular")
  const [showFilters, setShowFilters] = useState(false)
  const { addToCart } = useCart()

  // Apply filters
  let filteredItems = [...allItems]

  if (dietaryFilter.length > 0) {
    filteredItems = filteredItems.filter((item) =>
      dietaryFilter.some((diet) => item.dietary && item.dietary.includes(diet)),
    )
  }

  if (spiceFilter !== null) {
    filteredItems = filteredItems.filter((item) => item.spiceLevel <= spiceFilter)
  }

  // Apply sorting
  if (sortBy === "price-low") {
    filteredItems.sort((a, b) => a.price - b.price)
  } else if (sortBy === "price-high") {
    filteredItems.sort((a, b) => b.price - a.price)
  } else if (sortBy === "rating") {
    filteredItems.sort((a, b) => b.rating - a.rating)
  } else if (sortBy === "popular") {
    filteredItems.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
  }

  const getSpiceLevelText = (level) => {
    const labels = ["No Spice", "Mild", "Medium", "Hot", "Very Hot"]
    return labels[level] || ""
  }

  const toggleDietaryFilter = (filter) => {
    setDietaryFilter((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 md:top-16 bg-card border-b border-border z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("home")}
              className="hover:bg-muted"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{categoryData?.icon}</span>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{categoryData?.name}</h1>
                  <p className="text-sm text-muted-foreground">{filteredItems.length} items available</p>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Filter Bar */}
          {showFilters && (
            <div className="space-y-3 pt-3 border-t border-border animate-in fade-in slide-in-from-top-2">
              {/* Dietary Filters */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Dietary</p>
                <div className="flex flex-wrap gap-2">
                  {["vegetarian", "vegan", "halal", "pescatarian"].map((diet) => (
                    <Button
                      key={diet}
                      size="sm"
                      variant={dietaryFilter.includes(diet) ? "default" : "outline"}
                      onClick={() => toggleDietaryFilter(diet)}
                      className={dietaryFilter.includes(diet) ? "bg-primary text-primary-foreground" : ""}
                    >
                      {diet.charAt(0).toUpperCase() + diet.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Spice Level Filter */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Max Spice Level</p>
                <div className="flex flex-wrap gap-2">
                  {[null, 0, 1, 2, 3, 4].map((level) => {
                    const isActive = spiceFilter === level
                    const label = level === null ? "All" : level === 0 ? "No Spice" : getSpiceLevelText(level)
                    return (
                      <Button
                        key={level === null ? "all" : level}
                        size="sm"
                        variant={isActive ? "default" : "outline"}
                        onClick={() => setSpiceFilter(level)}
                        className={isActive ? "bg-primary text-primary-foreground" : ""}
                      >
                        {label}
                      </Button>
                    )
                  })}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Sort By</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: "popular", label: "Popular" },
                    { value: "rating", label: "Rating" },
                    { value: "price-low", label: "Price: Low to High" },
                    { value: "price-high", label: "Price: High to Low" },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      size="sm"
                      variant={sortBy === option.value ? "default" : "outline"}
                      onClick={() => setSortBy(option.value)}
                      className={sortBy === option.value ? "bg-primary text-primary-foreground" : ""}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No items match your filters</p>
            <Button
              variant="outline"
              onClick={() => {
                setDietaryFilter([])
                setSpiceFilter(null)
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 overflow-hidden group"
                onClick={() => onNavigate("item-detail", { item })}
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  {item.popular && (
                    <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground border-0">
                      Popular
                    </Badge>
                  )}
                  {item.spiceLevel > 0 && (
                    <div className="absolute top-3 left-3 bg-black/60 text-white px-2 py-1 rounded text-sm backdrop-blur-sm flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      {getSpiceLevelText(item.spiceLevel)}
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg text-foreground text-balance">{item.name}</h3>
                    <span className="font-bold text-primary whitespace-nowrap">Tk{item.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2 text-pretty">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-secondary text-secondary" />
                      <span className="text-sm font-medium">{item.rating}</span>
                      <span className="text-xs text-muted-foreground">({item.reviews})</span>
                    </div>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        addToCart(item)
                      }}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Add to Cart
                    </Button>
                  </div>

                  {/* Dietary Tags */}
                  {item.dietary && item.dietary.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {item.dietary.map((diet) => (
                        <span key={diet} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded">
                          {diet}
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
