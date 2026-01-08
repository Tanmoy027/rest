// Simplified menu data for debugging
export const menuData = {
  categories: [
    {
      id: "rice-dishes",
      name: "Rice Dishes",
      description: "Traditional Bengali rice preparations",
      icon: "🍚",
    },
    {
      id: "curries",
      name: "Curries",
      description: "Flavorful fish and meat curries",
      icon: "🍛",
    },
    {
      id: "street-food",
      name: "Street Food",
      description: "Popular Bengali street snacks",
      icon: "🥘",
    },
    {
      id: "desserts",
      name: "Desserts",
      description: "Sweet Bengali delicacies",
      icon: "🍮",
    },
    {
      id: "beverages",
      name: "Beverages",
      description: "Traditional drinks and refreshments",
      icon: "🥤",
    },
  ],
  items: [
    {
      id: "kacchi-biryani",
      name: "Kacchi Biryani",
      category: "rice-dishes",
      price: 450,
      description: "Aromatic mutton biryani with fragrant rice and spices",
      spiceLevel: 3,
      dietary: ["halal"],
      rating: 4.8,
      reviews: 234,
      image: "/kacchi-biryani-with-mutton-and-rice.jpg",
      popular: true,
      sizes: ["Regular", "Large"],
      addons: ["Raita", "Extra Meat", "Boiled Egg"],
    },
    {
      id: "bhuna-khichuri",
      name: "Bhuna Khichuri",
      category: "rice-dishes",
      price: 180,
      description: "Comfort food with rice and lentils cooked with ghee",
      spiceLevel: 1,
      dietary: ["vegetarian"],
      rating: 4.6,
      reviews: 156,
      image: "/bhuna-khichuri-bengali-rice-lentils.jpg",
      sizes: ["Regular"],
      addons: ["Fried Eggplant", "Pickle", "Papad"],
    },
    {
      id: "morog-polao",
      name: "Morog Polao",
      category: "rice-dishes",
      price: 350,
      description: "Fragrant chicken pilaf with ghee and spices",
      spiceLevel: 2,
      dietary: ["halal"],
      rating: 4.7,
      reviews: 189,
      image: "/morog-polao-bengali-chicken-rice.jpg",
      popular: true,
      sizes: ["Regular", "Large"],
      addons: ["Raita", "Extra Chicken", "Pickle"],
    },
    {
      id: "ilish-bhapa",
      name: "Ilish Bhapa",
      category: "curries",
      price: 550,
      description: "Hilsa fish steamed with mustard paste and chilies",
      spiceLevel: 3,
      dietary: ["pescatarian"],
      rating: 4.9,
      reviews: 287,
      image: "/ilish-bhapa-hilsa-fish-mustard-bengali.jpg",
      popular: true,
      sizes: ["2 Pieces", "4 Pieces"],
      addons: ["Extra Rice", "Salad", "Lemon"],
    },
    {
      id: "chingri-malai",
      name: "Chingri Malai Curry",
      category: "curries",
      price: 480,
      description: "Prawns in rich coconut milk gravy",
      spiceLevel: 2,
      dietary: ["pescatarian"],
      rating: 4.8,
      reviews: 221,
      image: "/chingri-malai-curry-prawns-coconut-bengali.jpg",
      popular: true,
      sizes: ["Regular", "Large"],
      addons: ["Extra Prawns", "Rice", "Paratha"],
    },
    {
      id: "fuchka",
      name: "Fuchka",
      category: "street-food",
      price: 80,
      description: "Crispy puris with spicy tamarind water",
      spiceLevel: 4,
      dietary: ["vegetarian", "vegan"],
      rating: 4.7,
      reviews: 456,
      image: "/fuchka-pani-puri-bengali-street-food.jpg",
      popular: true,
      sizes: ["6 Pieces", "12 Pieces"],
      addons: ["Extra Filling", "Extra Spicy Water"],
    },
    {
      id: "singara",
      name: "Singara",
      category: "street-food",
      price: 30,
      description: "Fried pastry with spiced potato filling",
      spiceLevel: 2,
      dietary: ["vegetarian", "vegan"],
      rating: 4.6,
      reviews: 289,
      image: "/singara-samosa-bengali-fried-snack.jpg",
      popular: true,
      sizes: ["2 Pieces", "4 Pieces", "6 Pieces"],
      addons: ["Tamarind Chutney", "Green Chutney"],
    },
    {
      id: "rasgulla",
      name: "Rasgulla",
      category: "desserts",
      price: 100,
      description: "Soft cottage cheese balls in sugar syrup",
      spiceLevel: 0,
      dietary: ["vegetarian"],
      rating: 4.8,
      reviews: 367,
      image: "/rasgulla-bengali-sweet-cottage-cheese.jpg",
      popular: true,
      sizes: ["2 Pieces", "4 Pieces", "6 Pieces"],
      addons: ["Extra Syrup"],
    },
    {
      id: "bengali-tea",
      name: "Bengali Tea",
      category: "beverages",
      price: 40,
      description: "Strong milk tea with aromatic spices",
      spiceLevel: 0,
      dietary: ["vegetarian"],
      rating: 4.7,
      reviews: 523,
      image: "/placeholder.svg?height=300&width=400",
      popular: true,
      sizes: ["Regular", "Large"],
      addons: ["Extra Sugar", "Ginger"],
    },
  ],
}

// Helper functions
export function getItemsByCategory(categoryId) {
  return menuData.items.filter((item) => item.category === categoryId)
}

export function getPopularItems() {
  return menuData.items.filter((item) => item.popular)
}

export function searchItems(query) {
  const lowerQuery = query.toLowerCase()
  return menuData.items.filter(
    (item) => item.name.toLowerCase().includes(lowerQuery) || item.description.toLowerCase().includes(lowerQuery),
  )
}

export function filterItems(filters) {
  return menuData.items.filter((item) => {
    if (filters.category && item.category !== filters.category) {
      return false
    }
    if (filters.spiceLevel !== undefined && item.spiceLevel > filters.spiceLevel) {
      return false
    }
    if (filters.dietary && filters.dietary.length > 0) {
      if (!item.dietary || !filters.dietary.some((d) => item.dietary.includes(d))) {
        return false
      }
    }
    if (filters.minPrice !== undefined && item.price < filters.minPrice) {
      return false
    }
    if (filters.maxPrice !== undefined && item.price > filters.maxPrice) {
      return false
    }
    return true
  })
}

export function getItemById(id) {
  return menuData.items.find((item) => item.id === id)
}

export function getCategoryById(id) {
  return menuData.categories.find((cat) => cat.id === id)
}
