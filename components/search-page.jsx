"use client"

import { useState, useEffect } from "react"
import { Search, X, Star, SlidersHorizontal, TrendingUp } from "lucide-react"
import { searchItems, filterItems, menuData } from "@/lib/menu-data"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

export function SearchPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    category: "",
    dietary: [],
    spiceLevel: undefined,
    minPrice: undefined,
    maxPrice: undefined,
  })
  const { addToCart } = useCart()

  // Perform search
  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchItems(searchQuery)
      const filtered = filterItems({ ...filters, items: results })
      setSearchResults(filtered)
    } else {
      // Show all items when no search query
      const filtered = filterItems(filters)
      setSearchResults(filtered)
    }
  }, [searchQuery, filters])

  const getSpiceLevelIndicator = (level) => {
    return Array(level).fill("🌶️").join("")
  }

  const toggleDietaryFilter = (diet) => {
    setFilters((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(diet) ? prev.dietary.filter((d) => d !== diet) : [...prev.dietary, diet],
    }))
  }

  const clearFilters = () => {
    setFilters({
      category: "",
      dietary: [],
      spiceLevel: undefined,
      minPrice: undefined,
      maxPrice: undefined,
    })
  }

  const hasActiveFilters =
    filters.category ||
    filters.dietary.length > 0 ||
    filters.spiceLevel !== undefined ||
    filters.minPrice ||
    filters.maxPrice

  const popularSearches = ["Biryani", "Fish Curry", "Street Food", "Sweets", "Tea"]

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <div className="sticky top-0 md:top-16 bg-card border-b border-border z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for dishes, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 h-12 text-base"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Filters</span>
              {hasActiveFilters && (
                <Badge className="ml-2 bg-primary text-primary-foreground h-5 w-5 p-0 flex items-center justify-center rounded-full">
                  !
                </Badge>
              )}
            </Button>
          </div>

          {/* Popular Searches */}
          {!searchQuery && (
            <div className="flex items-center gap-2 flex-wrap">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Popular:</span>
              {popularSearches.map((term) => (
                <Button key={term} variant="outline" size="sm" onClick={() => setSearchQuery(term)}>
                  {term}
                </Button>
              ))}
            </div>
          )}

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-border space-y-4 animate-in fade-in slide-in-from-top-2">
              {/* Category Filter */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Category</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant={!filters.category ? "default" : "outline"}
                    onClick={() => setFilters((prev) => ({ ...prev, category: "" }))}
                  >
                    All
                  </Button>
                  {menuData.categories.map((cat) => (
                    <Button
                      key={cat.id}
                      size="sm"
                      variant={filters.category === cat.id ? "default" : "outline"}
                      onClick={() => setFilters((prev) => ({ ...prev, category: cat.id }))}
                      className={
                        filters.category === cat.id ? "bg-primary text-primary-foreground" : "hover:border-primary"
                      }
                    >
                      {cat.icon} {cat.name}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Dietary Filters */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Dietary</p>
                <div className="flex flex-wrap gap-2">
                  {["vegetarian", "vegan", "halal", "pescatarian"].map((diet) => (
                    <Button
                      key={diet}
                      size="sm"
                      variant={filters.dietary.includes(diet) ? "default" : "outline"}
                      onClick={() => toggleDietaryFilter(diet)}
                      className={
                        filters.dietary.includes(diet) ? "bg-primary text-primary-foreground" : "hover:border-primary"
                      }
                    >
                      {diet.charAt(0).toUpperCase() + diet.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Max Spice Level</p>
                <div className="flex flex-wrap gap-2">
                  {[undefined, 0, 1, 2, 3, 4].map((level) => {
                    const isActive = filters.spiceLevel === level
                    const label = level === undefined ? "All" : level === 0 ? "No Spice" : getSpiceLevelIndicator(level)
                    return (
                      <Button
                        key={level === undefined ? "all" : level}
                        size="sm"
                        variant={isActive ? "default" : "outline"}
                        onClick={() => setFilters((prev) => ({ ...prev, spiceLevel: level }))}
                        className={isActive ? "bg-primary text-primary-foreground" : "hover:border-primary"}
                      >
                        {label}
                      </Button>
                    )
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Price Range (Tk)</p>
                <div className="flex gap-3 items-center">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice || ""}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, minPrice: e.target.value ? Number(e.target.value) : undefined }))
                    }
                    className="w-24"
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice || ""}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, maxPrice: e.target.value ? Number(e.target.value) : undefined }))
                    }
                    className="w-24"
                  />
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-auto">
                      Clear All
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {/* Results Header */}
        <div className="mb-6">
          {searchQuery ? (
            <h2 className="text-xl font-semibold text-foreground">
              Found {searchResults.length} results for &quot;{searchQuery}&quot;
            </h2>
          ) : (
            <h2 className="text-xl font-semibold text-foreground">
              {hasActiveFilters ? `${searchResults.length} items match your filters` : "Browse All Items"}
            </h2>
          )}
        </div>

        {/* Results Grid */}
        {searchResults.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-muted-foreground mb-2">No items found</p>
            <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                clearFilters()
              }}
            >
              Clear Everything
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((item) => (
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
                    <div className="absolute top-3 left-3 bg-black/60 text-white px-2 py-1 rounded text-sm backdrop-blur-sm">
                      {getSpiceLevelIndicator(item.spiceLevel)}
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
