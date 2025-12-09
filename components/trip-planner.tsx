"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Plane, Hotel, Plus, Wallet, Package, Check, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface BudgetItem {
  id: string
  category: string
  name: string
  amount: number
  paid: boolean
}

interface PackingItem {
  id: string
  category: string
  name: string
  packed: boolean
}

const initialBudget: BudgetItem[] = [
  { id: "1", category: "flights", name: "Round-trip flights", amount: 850, paid: true },
  { id: "2", category: "accommodation", name: "Hotel (5 nights)", amount: 750, paid: true },
  { id: "3", category: "activities", name: "Temple tours", amount: 120, paid: false },
  { id: "4", category: "food", name: "Daily meals (est.)", amount: 300, paid: false },
  { id: "5", category: "transport", name: "Local transport", amount: 100, paid: false },
  { id: "6", category: "shopping", name: "Souvenirs", amount: 200, paid: false },
]

const initialPacking: PackingItem[] = [
  { id: "1", category: "essentials", name: "Passport", packed: true },
  { id: "2", category: "essentials", name: "Travel insurance docs", packed: true },
  { id: "3", category: "essentials", name: "Phone charger", packed: false },
  { id: "4", category: "clothing", name: "Comfortable walking shoes", packed: true },
  { id: "5", category: "clothing", name: "Light jacket", packed: false },
  { id: "6", category: "clothing", name: "Modest temple clothing", packed: false },
  { id: "7", category: "toiletries", name: "Sunscreen", packed: false },
  { id: "8", category: "toiletries", name: "Insect repellent", packed: false },
  { id: "9", category: "electronics", name: "Camera", packed: true },
  { id: "10", category: "electronics", name: "Power adapter", packed: false },
]

const packingCategories = ["essentials", "clothing", "toiletries", "electronics", "medications"]
const budgetCategories = ["flights", "accommodation", "activities", "food", "transport", "shopping"]

export function TripPlanner() {
  const [activeTab, setActiveTab] = useState<"itinerary" | "budget" | "packing" | "bookings">("itinerary")
  const [budget, setBudget] = useState(initialBudget)
  const [packing, setPacking] = useState(initialPacking)
  const [showAddBudget, setShowAddBudget] = useState(false)
  const [showAddPacking, setShowAddPacking] = useState(false)
  const [newBudgetItem, setNewBudgetItem] = useState({ category: "activities", name: "", amount: "" })
  const [newPackingItem, setNewPackingItem] = useState({ category: "essentials", name: "" })

  const totalBudget = budget.reduce((sum, item) => sum + item.amount, 0)
  const paidAmount = budget.filter((item) => item.paid).reduce((sum, item) => sum + item.amount, 0)
  const packedCount = packing.filter((item) => item.packed).length

  const togglePacked = (id: string) => {
    setPacking((prev) => prev.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)))
  }

  const togglePaid = (id: string) => {
    setBudget((prev) => prev.map((item) => (item.id === id ? { ...item, paid: !item.paid } : item)))
  }

  const addBudgetItem = () => {
    if (!newBudgetItem.name || !newBudgetItem.amount) return
    const item: BudgetItem = {
      id: Date.now().toString(),
      category: newBudgetItem.category,
      name: newBudgetItem.name,
      amount: Number.parseFloat(newBudgetItem.amount),
      paid: false,
    }
    setBudget([...budget, item])
    setNewBudgetItem({ category: "activities", name: "", amount: "" })
    setShowAddBudget(false)
  }

  const addPackingItem = () => {
    if (!newPackingItem.name) return
    const item: PackingItem = {
      id: Date.now().toString(),
      category: newPackingItem.category,
      name: newPackingItem.name,
      packed: false,
    }
    setPacking([...packing, item])
    setNewPackingItem({ category: "essentials", name: "" })
    setShowAddPacking(false)
  }

  const deleteBudgetItem = (id: string) => {
    setBudget((prev) => prev.filter((item) => item.id !== id))
  }

  const deletePackingItem = (id: string) => {
    setPacking((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/itinerary">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-serif text-lg font-semibold text-foreground">Jaipur Adventure</h1>
              <p className="text-xs text-muted-foreground">Dec 15-17, 2024 · 3 days</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-border bg-card">
        {[
          { id: "itinerary", label: "Itinerary", icon: Calendar },
          { id: "budget", label: "Budget", icon: Wallet },
          { id: "packing", label: "Packing", icon: Package },
          { id: "bookings", label: "Bookings", icon: Plane },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all border-b-2",
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {activeTab === "itinerary" && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Calendar className="h-12 w-12 text-primary mb-4" />
            <h3 className="font-serif font-semibold text-foreground mb-2">Day-by-Day Itinerary</h3>
            <p className="text-sm text-muted-foreground mb-4">Plan your trip with detailed daily activities</p>
            <Link href="/itinerary">
              <Button className="rounded-full bg-primary">Open Itinerary Builder</Button>
            </Link>
          </div>
        )}

        {activeTab === "budget" && (
          <div className="flex flex-col gap-4">
            {/* Budget Summary */}
            <Card className="border-2 border-primary/30 bg-gradient-to-r from-primary/10 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Trip Budget</h3>
                  <Badge className="rounded-full bg-primary/20 text-primary">${totalBudget.toLocaleString()}</Badge>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 h-3 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all"
                      style={{ width: `${(paidAmount / totalBudget) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {Math.round((paidAmount / totalBudget) * 100)}%
                  </span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Paid: ${paidAmount.toLocaleString()}</span>
                  <span>Remaining: ${(totalBudget - paidAmount).toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            {/* Budget Items by Category */}
            {budgetCategories.map((category) => {
              const categoryItems = budget.filter((item) => item.category === category)
              if (categoryItems.length === 0) return null
              return (
                <div key={category}>
                  <h4 className="font-medium text-foreground capitalize mb-2 text-sm">{category}</h4>
                  <div className="flex flex-col gap-2">
                    {categoryItems.map((item) => (
                      <Card key={item.id} className="border-2 border-border">
                        <CardContent className="p-3 flex items-center gap-3">
                          <button
                            onClick={() => togglePaid(item.id)}
                            className={cn(
                              "flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all",
                              item.paid ? "border-primary bg-primary" : "border-border hover:border-primary",
                            )}
                          >
                            {item.paid && <Check className="h-3 w-3 text-white" />}
                          </button>
                          <div className="flex-1">
                            <p
                              className={cn(
                                "font-medium text-sm",
                                item.paid ? "text-muted-foreground line-through" : "text-foreground",
                              )}
                            >
                              {item.name}
                            </p>
                          </div>
                          <span className="font-semibold text-foreground">${item.amount}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full text-muted-foreground hover:text-destructive"
                            onClick={() => deleteBudgetItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* Add Budget Item */}
            {showAddBudget ? (
              <Card className="border-2 border-primary">
                <CardContent className="p-4">
                  <div className="flex flex-col gap-3">
                    <select
                      value={newBudgetItem.category}
                      onChange={(e) => setNewBudgetItem({ ...newBudgetItem, category: e.target.value })}
                      className="h-10 rounded-lg border-2 border-border bg-background px-3 text-foreground text-sm"
                    >
                      {budgetCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                      ))}
                    </select>
                    <Input
                      placeholder="Item name"
                      value={newBudgetItem.name}
                      onChange={(e) => setNewBudgetItem({ ...newBudgetItem, name: e.target.value })}
                      className="h-10 rounded-lg border-2 text-foreground"
                    />
                    <Input
                      type="number"
                      placeholder="Amount ($)"
                      value={newBudgetItem.amount}
                      onChange={(e) => setNewBudgetItem({ ...newBudgetItem, amount: e.target.value })}
                      className="h-10 rounded-lg border-2 text-foreground"
                    />
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 rounded-lg bg-transparent"
                        onClick={() => setShowAddBudget(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="flex-1 rounded-lg bg-primary" onClick={addBudgetItem}>
                        Add Item
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Button
                variant="outline"
                className="rounded-xl border-2 border-dashed h-12 bg-transparent"
                onClick={() => setShowAddBudget(true)}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Budget Item
              </Button>
            )}
          </div>
        )}

        {activeTab === "packing" && (
          <div className="flex flex-col gap-4">
            {/* Packing Progress */}
            <Card className="border-2 border-secondary/30 bg-gradient-to-r from-secondary/10 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Packing Progress</h3>
                  <Badge className="rounded-full bg-secondary/20 text-secondary">
                    {packedCount}/{packing.length}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-3 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-secondary to-orange rounded-full transition-all"
                      style={{ width: `${(packedCount / packing.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {Math.round((packedCount / packing.length) * 100)}%
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Packing Items by Category */}
            {packingCategories.map((category) => {
              const categoryItems = packing.filter((item) => item.category === category)
              if (categoryItems.length === 0) return null
              return (
                <div key={category}>
                  <h4 className="font-medium text-foreground capitalize mb-2 text-sm">{category}</h4>
                  <Card className="border-2 border-border">
                    <CardContent className="p-0">
                      {categoryItems.map((item, index) => (
                        <div
                          key={item.id}
                          className={cn(
                            "flex items-center gap-3 p-3",
                            index !== categoryItems.length - 1 && "border-b border-border",
                          )}
                        >
                          <button
                            onClick={() => togglePacked(item.id)}
                            className={cn(
                              "flex h-6 w-6 items-center justify-center rounded border-2 transition-all",
                              item.packed ? "border-secondary bg-secondary" : "border-border hover:border-secondary",
                            )}
                          >
                            {item.packed && <Check className="h-3 w-3 text-white" />}
                          </button>
                          <span
                            className={cn(
                              "flex-1 text-sm",
                              item.packed ? "text-muted-foreground line-through" : "text-foreground",
                            )}
                          >
                            {item.name}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full text-muted-foreground hover:text-destructive"
                            onClick={() => deletePackingItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              )
            })}

            {/* Add Packing Item */}
            {showAddPacking ? (
              <Card className="border-2 border-secondary">
                <CardContent className="p-4">
                  <div className="flex flex-col gap-3">
                    <select
                      value={newPackingItem.category}
                      onChange={(e) => setNewPackingItem({ ...newPackingItem, category: e.target.value })}
                      className="h-10 rounded-lg border-2 border-border bg-background px-3 text-foreground text-sm"
                    >
                      {packingCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                      ))}
                    </select>
                    <Input
                      placeholder="Item name"
                      value={newPackingItem.name}
                      onChange={(e) => setNewPackingItem({ ...newPackingItem, name: e.target.value })}
                      className="h-10 rounded-lg border-2 text-foreground"
                    />
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 rounded-lg bg-transparent"
                        onClick={() => setShowAddPacking(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="flex-1 rounded-lg bg-secondary" onClick={addPackingItem}>
                        Add Item
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Button
                variant="outline"
                className="rounded-xl border-2 border-dashed h-12 bg-transparent"
                onClick={() => setShowAddPacking(true)}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Packing Item
              </Button>
            )}
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="flex flex-col gap-4">
            {/* Flight Booking Placeholder */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <Plane className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Flights</h3>
                    <p className="text-xs text-muted-foreground">Search and book flights</p>
                  </div>
                  <Badge className="rounded-full bg-orange/20 text-orange">Coming Soon</Badge>
                </div>
                <Button variant="outline" className="w-full rounded-xl border-2 bg-transparent" disabled>
                  <Plane className="mr-2 h-4 w-4" />
                  Search Flights
                </Button>
              </CardContent>
            </Card>

            {/* Hotel Booking Placeholder */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
                    <Hotel className="h-5 w-5 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">Hotels</h3>
                    <p className="text-xs text-muted-foreground">Find accommodation</p>
                  </div>
                  <Badge className="rounded-full bg-orange/20 text-orange">Coming Soon</Badge>
                </div>
                <Button variant="outline" className="w-full rounded-xl border-2 bg-transparent" disabled>
                  <Hotel className="mr-2 h-4 w-4" />
                  Search Hotels
                </Button>
              </CardContent>
            </Card>

            {/* Booked Items */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Your Bookings</h3>
              <Card className="border-2 border-primary/30 bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                      <Hotel className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">Rambagh Palace</h4>
                      <p className="text-xs text-muted-foreground">Dec 15-17 · 2 nights</p>
                    </div>
                    <Badge className="rounded-full bg-primary/20 text-primary">Confirmed</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
