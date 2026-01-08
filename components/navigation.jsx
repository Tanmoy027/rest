"use client"
import { Home, Search, ShoppingCart, User } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export function Navigation({ currentPage, onNavigate }) {
  const { itemCount } = useCart()

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "cart", label: "Cart", icon: ShoppingCart, badge: itemCount },
    { id: "profile", label: "Profile", icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 md:top-0 md:bottom-auto">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-around md:justify-between h-16">
          {/* Logo - hidden on mobile, shown on desktop */}
          <div className="hidden md:flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">BB</span>
            </div>
            <span className="font-bold text-lg text-foreground">Bengali Bites</span>
          </div>

          {/* Nav Items */}
          <div className="flex items-center gap-1 md:gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === item.id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs md:text-sm font-medium">{item.label}</span>
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 md:relative md:top-0 md:right-0 bg-secondary text-secondary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
