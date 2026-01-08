"use client"

import { ArrowLeft, ChevronRight } from "lucide-react"
import { menuData, getItemsByCategory } from "@/lib/menu-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function CategoriesPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 md:top-16 bg-card border-b border-border z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("home")}
              className="hover:bg-muted"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">All Categories</h1>
              <p className="text-sm text-muted-foreground">Explore our authentic Bengali cuisine</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {menuData.categories.map((category) => {
            const categoryItems = getItemsByCategory(category.id)

            return (
              <Card
                key={category.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group"
                onClick={() => onNavigate("menu", { category: category.id })}
              >
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Category Info */}
                    <div className="flex-1 p-6 md:p-8">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-5xl">{category.icon}</div>
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {category.name}
                          </h2>
                          <p className="text-muted-foreground mb-4 text-pretty">{category.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-muted-foreground">{categoryItems.length} items</span>
                            <div className="flex items-center gap-1 text-primary font-medium">
                              View Menu
                              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sample Items */}
                      <div className="flex gap-2 flex-wrap">
                        {categoryItems.slice(0, 5).map((item) => (
                          <span key={item.id} className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                            {item.name}
                          </span>
                        ))}
                        {categoryItems.length > 5 && (
                          <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                            +{categoryItems.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Image Preview */}
                    <div className="md:w-64 h-48 md:h-auto bg-muted relative overflow-hidden">
                      {categoryItems[0]?.image && (
                        <>
                          <img
                            src={categoryItems[0].image || "/placeholder.svg"}
                            alt={category.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
