"use client"

import { useState } from "react"
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function CartPage({ onNavigate }) {
  const { cart, removeFromCart, updateQuantity, subtotal, deliveryFee, tax, total, clearCart, addOrderToHistory } =
    useCart()
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState(null)
  const [showCheckout, setShowCheckout] = useState(false)
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [notes, setNotes] = useState("")

  const validPromoCodes = {
    BENGALI10: { discount: 0.1, description: "10% off" },
    FIRST20: { discount: 0.2, description: "20% off first order" },
    WELCOME15: { discount: 0.15, description: "15% welcome discount" },
  }

  const applyPromoCode = () => {
    const code = promoCode.toUpperCase()
    if (validPromoCodes[code]) {
      setAppliedPromo({ code, ...validPromoCodes[code] })
    } else {
      alert("Invalid promo code")
    }
  }

  const removePromo = () => {
    setAppliedPromo(null)
    setPromoCode("")
  }

  const calculateFinalTotal = () => {
    let finalTotal = total
    if (appliedPromo) {
      finalTotal = finalTotal * (1 - appliedPromo.discount)
    }
    return finalTotal
  }

  const handleCheckout = () => {
    if (!deliveryAddress || !phone) {
      alert("Please provide delivery address and phone number")
      return
    }

    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart,
      subtotal,
      deliveryFee,
      tax,
      discount: appliedPromo ? subtotal * appliedPromo.discount : 0,
      total: calculateFinalTotal(),
      deliveryAddress,
      phone,
      notes,
      status: "confirmed",
    }

    addOrderToHistory(order)
    clearCart()
    alert("Order placed successfully!")
    onNavigate("profile")
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingBag className="w-24 h-24 mx-auto text-muted-foreground mb-6" />
          <h2 className="text-2xl font-bold text-foreground mb-3">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some delicious Bengali dishes to get started</p>
          <Button size="lg" onClick={() => onNavigate("home")} className="bg-primary text-primary-foreground">
            Browse Menu
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="sticky top-0 md:top-16 bg-card border-b border-border z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Your Cart ({cart.length} items)</h1>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.cartId} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    {/* Item Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground text-balance">{item.name}</h3>
                          {item.customization?.size && (
                            <p className="text-sm text-muted-foreground">Size: {item.customization.size}</p>
                          )}
                          {item.customization?.addons && item.customization.addons.length > 0 && (
                            <p className="text-sm text-muted-foreground">
                              Add-ons: {item.customization.addons.join(", ")}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.cartId)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 bg-transparent"
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 bg-transparent"
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">Tk{item.price * item.quantity}</p>
                          {item.quantity > 1 && <p className="text-xs text-muted-foreground">Tk{item.price} each</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button
              variant="outline"
              onClick={clearCart}
              className="w-full text-destructive hover:text-destructive bg-transparent"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Cart
            </Button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Promo Code */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    Promo Code
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                      <div>
                        <Badge className="bg-secondary text-secondary-foreground mb-1">{appliedPromo.code}</Badge>
                        <p className="text-sm text-muted-foreground">{appliedPromo.description}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={removePromo}>
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        className="flex-1"
                      />
                      <Button onClick={applyPromoCode} variant="outline">
                        Apply
                      </Button>
                    </div>
                  )}
                  <div className="text-xs text-muted-foreground">
                    <p>Try: BENGALI10, FIRST20, WELCOME15</p>
                  </div>
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">Tk{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="font-medium">Tk{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (5%)</span>
                    <span className="font-medium">Tk{tax.toFixed(2)}</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-sm text-secondary">
                      <span>Discount ({appliedPromo.description})</span>
                      <span className="font-medium">-Tk{(subtotal * appliedPromo.discount).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-lg">Total</span>
                      <span className="font-bold text-xl text-primary">Tk{calculateFinalTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  {!showCheckout ? (
                    <Button
                      size="lg"
                      onClick={() => setShowCheckout(true)}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Proceed to Checkout
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  ) : (
                    <div className="space-y-3 pt-3 border-t border-border">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">
                          Delivery Address <span className="text-destructive">*</span>
                        </label>
                        <Input
                          placeholder="Enter your delivery address"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">
                          Phone Number <span className="text-destructive">*</span>
                        </label>
                        <Input
                          type="tel"
                          placeholder="Enter your phone number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">
                          Delivery Notes (Optional)
                        </label>
                        <Input
                          placeholder="Any special instructions?"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>
                      <Button
                        size="lg"
                        onClick={handleCheckout}
                        className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                      >
                        Place Order
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
