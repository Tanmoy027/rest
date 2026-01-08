"use client"

import { useState } from "react"
import { CartProvider } from "@/contexts/cart-context"
import { Navigation } from "@/components/navigation"
import { HomePage } from "@/components/home-page"
import { CategoriesPage } from "@/components/categories-page"
import { MenuPage } from "@/components/menu-page"
import { ItemDetailPage } from "@/components/item-detail-page"
import { SearchPage } from "@/components/search-page"
import { CartPage } from "@/components/cart-page"
import { ProfilePage } from "@/components/profile-page"

export default function Page() {
  const [currentPage, setCurrentPage] = useState("home")
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)

  const navigate = (page, data) => {
    setCurrentPage(page)
    if (page === "menu" && data?.category) {
      setSelectedCategory(data.category)
    }
    if (page === "item-detail" && data?.item) {
      setSelectedItem(data.item)
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={navigate} />
      case "categories":
        return <CategoriesPage onNavigate={navigate} />
      case "menu":
        return <MenuPage category={selectedCategory} onNavigate={navigate} />
      case "item-detail":
        return <ItemDetailPage item={selectedItem} onNavigate={navigate} />
      case "search":
        return <SearchPage onNavigate={navigate} />
      case "cart":
        return <CartPage onNavigate={navigate} />
      case "profile":
        return <ProfilePage onNavigate={navigate} />
      default:
        return <HomePage onNavigate={navigate} />
    }
  }

  return (
    <CartProvider>
      <div className="min-h-screen pb-20 md:pb-0 md:pt-16">
        <Navigation currentPage={currentPage} onNavigate={navigate} />
        <main className="w-full">{renderPage()}</main>
      </div>
    </CartProvider>
  )
}
