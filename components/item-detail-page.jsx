"use client"

import { useState } from "react"
import { ArrowLeft, Star, Minus, Plus, ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ItemDetailPage({ item, onNavigate }) {
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState(item?.sizes?.[0] || null)
  const [selectedAddons, setSelectedAddons] = useState([])
  const [quantity, setQuantity] = useState(1)

  if (!item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Item not found</p>
          <Button onClick={() => onNavigate("home")}>Go Home</Button>
        </div>
      </div>
    )
  }

  const getSpiceLevelIndicator = (level) => {
    return Array(level).fill("🌶️").join("")
  }

  const getSpiceLevelText = (level) => {
    const labels = ["No Spice", "Mild", "Medium", "Hot", "Very Hot"]
    return labels[level] || "Unknown"
  }

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) => (prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]))
  }

  const getAddonPrice = (addon) => {
    if (
      addon.includes("Extra Meat") ||
      addon.includes("Extra Chicken") ||
      addon.includes("Extra Beef") ||
      addon.includes("Extra Prawns")
    ) {
      return 80
    }
    if (addon === "Ice Cream Scoop") {
      return 50
    }
    return 20
  }

  const calculateTotalPrice = () => {
    let total = item.price
    selectedAddons.forEach((addon) => {
      total += getAddonPrice(addon)
    })
    return total * quantity
  }

  const handleAddToCart = () => {
    const customization = {
      size: selectedSize,
      addons: selectedAddons,
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(item, customization)
    }

    onNavigate("cart")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 md:top-16 bg-card/95 backdrop-blur-sm border-b border-border z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onNavigate("home")}
            className="hover:bg-muted"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-2 gap-0 md:gap-8">
          {/* Image Section */}
          <div className="relative h-[400px] md:h-screen md:sticky md:top-16 bg-muted">
            <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            {item.popular && (
              <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground border-0 text-base px-3 py-1">
                Popular Choice
              </Badge>
            )}
            {item.spiceLevel > 0 && (
              <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-base backdrop-blur-sm">
                {getSpiceLevelIndicator(item.spiceLevel)} {getSpiceLevelText(item.spiceLevel)}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="px-4 py-6 md:py-12">
            <div className="max-w-xl">
              {/* Title and Price */}
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">{item.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl font-bold text-primary">Tk{item.price}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-secondary text-secondary" />
                    <span className="text-lg font-medium">{item.rating}</span>
                    <span className="text-muted-foreground">({item.reviews} reviews)</span>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-muted-foreground text-pretty">{item.description}</p>
              </div>

              {/* Dietary Info */}
              {item.dietary && item.dietary.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {item.dietary.map((diet) => (
                      <Badge key={diet} variant="outline" className="text-sm px-3 py-1">
                        {diet.charAt(0).toUpperCase() + diet.slice(1)}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {item.sizes && item.sizes.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3 text-foreground">Select Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {item.sizes.map((size) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        onClick={() => setSelectedSize(size)}
                        className={
                          selectedSize === size
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "hover:border-primary"
                        }
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Addons */}
              {item.addons && item.addons.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3 text-foreground">Add-ons (Optional)</h3>
                  <div className="space-y-2">
                    {item.addons.map((addon) => {
                      const addonPrice = getAddonPrice(addon)
                      return (
                        <Card
                          key={addon}
                          className={`cursor-pointer transition-all duration-200 ${
                            selectedAddons.includes(addon) ? "border-primary bg-primary/5" : "hover:border-primary/50"
                          }`}
                          onClick={() => toggleAddon(addon)}
                        >
                          <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                                  selectedAddons.includes(addon) ? "bg-primary border-primary" : "border-input"
                                }`}
                              >
                                {selectedAddons.includes(addon) && (
                                  <svg
                                    className="w-3 h-3 text-primary-foreground"
                                    fill="currentColor"
                                    viewBox="0 0 12 12"
                                  >
                                    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" fill="none" />
                                  </svg>
                                )}
                              </div>
                              <span className="font-medium text-foreground">{addon}</span>
                            </div>
                            <span className="text-muted-foreground">+Tk{addonPrice}</span>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-3 text-foreground">Quantity</h3>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="h-12 w-12"
                  >
                    <Minus className="w-5 h-5" />
                  </Button>
                  <span className="text-2xl font-bold text-foreground w-12 text-center">{quantity}</span>
                  <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)} className="h-12 w-12">
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <div className="sticky bottom-4 md:relative md:bottom-0">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg font-semibold shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart - Tk{calculateTotalPrice()}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
