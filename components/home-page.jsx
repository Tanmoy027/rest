"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star, TrendingUp, Sparkles, Flame } from "lucide-react"
import { getPopularItems, menuData } from "@/lib/menu-data"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function HomePage({ onNavigate }) {
  const popularItems = getPopularItems()
  const [currentSlide, setCurrentSlide] = useState(0)
  const { addToCart } = useCart()

  const heroSlides = [
    {
      title: "Taste of Bengal",
      subtitle: "Authentic flavors delivered to your door",
      image: "/kacchi-biryani-with-mutton-and-rice.jpg",
      cta: "Order Kacchi Biryani",
      itemId: "kacchi-biryani",
    },
    {
      title: "Fresh Ilish Bhapa",
      subtitle: "Traditional hilsa fish specialty",
      image: "/ilish-bhapa-hilsa-fish-mustard-bengali.jpg",
      cta: "Try Ilish Bhapa",
      itemId: "ilish-bhapa",
    },
    {
      title: "Street Food Favorites",
      subtitle: "Crispy, spicy, and irresistible",
      image: "/fuchka-pani-puri-bengali-street-food.jpg",
      cta: "Explore Street Food",
      categoryId: "street-food",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [heroSlides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const handleSlideAction = (slide) => {
    if (slide.categoryId) {
      onNavigate("menu", { category: slide.categoryId })
    } else if (slide.itemId) {
      const item = popularItems.find((i) => i.id === slide.itemId)
      if (item) {
        onNavigate("item-detail", { item })
      }
    }
  }

  const getSpiceLevelText = (level) => {
    const labels = ["No Spice", "Mild", "Medium", "Hot", "Very Hot"]
    return labels[level] || ""
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Carousel */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-500 ${
              index === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
            </div>
            <div className="relative h-full max-w-screen-xl mx-auto px-4 flex flex-col justify-end pb-12 md:pb-20">
              <div className="max-w-2xl">
                <Badge className="mb-4 bg-secondary text-secondary-foreground border-0">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 text-balance">{slide.title}</h1>
                <p className="text-lg md:text-xl text-white/90 mb-6 text-pretty">{slide.subtitle}</p>
                <Button
                  size="lg"
                  onClick={() => handleSlideAction(slide)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
                >
                  {slide.cta}
                </Button>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-200"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-200"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 py-8">
        {/* Categories Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Explore Categories</h2>
            <Button
              variant="ghost"
              onClick={() => onNavigate("categories")}
              className="text-primary hover:text-primary hover:bg-primary/10"
            >
              View All
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {menuData.categories.map((category) => (
              <Card
                key={category.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 overflow-hidden group border-2 hover:border-primary"
                onClick={() => onNavigate("menu", { category: category.id })}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground text-pretty">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Popular Items Section */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-secondary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Trending Now</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.slice(0, 6).map((item) => (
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
                  <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground border-0">
                    Popular
                  </Badge>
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
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Craving Bengali Cuisine?</h2>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto text-pretty">
            From aromatic biryanis to mouth-watering street food, explore our complete menu of authentic Bengali
            delights
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate("search")}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            Browse Full Menu
          </Button>
        </section>
      </div>
    </div>
  )
}
