"use client"

import { useState } from "react"
import { User, MapPin, Phone, Mail, Edit2, History, Settings, Moon, Sun } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function ProfilePage({ onNavigate }) {
  const { user, updateUser } = useCart()
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState({ ...user })
  const [darkMode, setDarkMode] = useState(false)

  const handleSave = () => {
    updateUser(editedUser)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedUser({ ...user })
    setIsEditing(false)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  const getOrderStatusColor = (status) => {
    const colors = {
      confirmed: "bg-secondary text-secondary-foreground",
      preparing: "bg-primary/20 text-primary",
      delivered: "bg-green-500/20 text-green-700 dark:text-green-400",
      cancelled: "bg-destructive/20 text-destructive",
    }
    return colors[status] || "bg-muted text-muted-foreground"
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 md:top-16 bg-card border-b border-border z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-1 space-y-4">
            {/* Profile Card */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Account Information</CardTitle>
                  {!isEditing && (
                    <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Profile Avatar */}
                <div className="flex flex-col items-center pb-4 border-b border-border">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="font-semibold text-xl text-foreground">{user.name}</h2>
                  <p className="text-sm text-muted-foreground">Member since 2024</p>
                </div>

                {/* Editable Fields */}
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
                      <User className="w-4 h-4" />
                      Name
                    </label>
                    {isEditing ? (
                      <Input
                        value={editedUser.name}
                        onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                      />
                    ) : (
                      <p className="text-foreground">{user.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
                      <Mail className="w-4 h-4" />
                      Email
                    </label>
                    {isEditing ? (
                      <Input
                        type="email"
                        value={editedUser.email}
                        onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                      />
                    ) : (
                      <p className="text-foreground">{user.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
                      <Phone className="w-4 h-4" />
                      Phone
                    </label>
                    {isEditing ? (
                      <Input
                        type="tel"
                        value={editedUser.phone}
                        onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                        placeholder="Enter phone number"
                      />
                    ) : (
                      <p className="text-foreground">{user.phone || "Not provided"}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4" />
                      Address
                    </label>
                    {isEditing ? (
                      <Input
                        value={editedUser.address}
                        onChange={(e) => setEditedUser({ ...editedUser, address: e.target.value })}
                        placeholder="Enter delivery address"
                      />
                    ) : (
                      <p className="text-foreground">{user.address || "Not provided"}</p>
                    )}
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-2 pt-3">
                    <Button onClick={handleSave} className="flex-1 bg-primary text-primary-foreground">
                      Save Changes
                    </Button>
                    <Button onClick={handleCancel} variant="outline" className="flex-1 bg-transparent">
                      Cancel
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Settings Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    <span className="text-sm font-medium">Dark Mode</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleDarkMode}
                    className={darkMode ? "bg-primary text-primary-foreground" : ""}
                  >
                    {darkMode ? "On" : "Off"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <History className="w-6 h-6" />
                  Order History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {user.orderHistory && user.orderHistory.length > 0 ? (
                  <div className="space-y-4">
                    {user.orderHistory.map((order) => (
                      <Card key={order.id} className="border-2">
                        <CardContent className="p-4">
                          {/* Order Header */}
                          <div className="flex items-start justify-between mb-3 pb-3 border-b border-border">
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <h3 className="font-semibold text-foreground">Order {order.id}</h3>
                                <Badge className={getOrderStatusColor(order.status)}>
                                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{formatDate(order.date)}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg text-primary">Tk{order.total.toFixed(2)}</p>
                              <p className="text-xs text-muted-foreground">{order.items.length} items</p>
                            </div>
                          </div>

                          {/* Order Items */}
                          <div className="space-y-2 mb-3">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex items-center gap-3 text-sm">
                                <div className="w-12 h-12 rounded bg-muted overflow-hidden flex-shrink-0">
                                  <img
                                    src={item.image || "/placeholder.svg"}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-foreground truncate">{item.name}</p>
                                  {item.customization?.size && (
                                    <p className="text-xs text-muted-foreground">Size: {item.customization.size}</p>
                                  )}
                                </div>
                                <div className="text-right whitespace-nowrap">
                                  <p className="font-medium">x{item.quantity}</p>
                                  <p className="text-xs text-muted-foreground">Tk{item.price * item.quantity}</p>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Delivery Info */}
                          <div className="pt-3 border-t border-border">
                            <div className="grid md:grid-cols-2 gap-3 text-sm">
                              <div>
                                <p className="text-muted-foreground mb-1">Delivery Address</p>
                                <p className="text-foreground">{order.deliveryAddress}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground mb-1">Contact</p>
                                <p className="text-foreground">{order.phone}</p>
                              </div>
                              {order.notes && (
                                <div className="md:col-span-2">
                                  <p className="text-muted-foreground mb-1">Notes</p>
                                  <p className="text-foreground">{order.notes}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <History className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-xl text-muted-foreground mb-2">No orders yet</p>
                    <p className="text-muted-foreground mb-6">Start ordering to see your history here</p>
                    <Button onClick={() => onNavigate("home")} className="bg-primary text-primary-foreground">
                      Browse Menu
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
