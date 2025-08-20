"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Star,
  Clock,
  Gamepad2,
  ShoppingCart,
  CreditCard,
  Smartphone,
  Video,
  Gift,
  ExternalLink,
} from "lucide-react"

// Mock offer data with different providers
const mockOffers = [
  {
    id: 1,
    title: "Download & Play Mobile Legends",
    description: "Download the game and reach level 10",
    reward: 5.25,
    provider: "Torox",
    category: "gaming",
    difficulty: "Medium",
    timeEstimate: "30-45 min",
    rating: 4.8,
    completions: 1250,
    image: "/mobile-game-icon.png",
    requirements: ["Android 6.0+", "1GB RAM", "Complete tutorial"],
    featured: true,
  },
  {
    id: 2,
    title: "Sign up for CashApp",
    description: "Create account and verify identity",
    reward: 12.5,
    provider: "Adgem",
    category: "financial",
    difficulty: "Easy",
    timeEstimate: "10-15 min",
    rating: 4.6,
    completions: 890,
    image: "/financial-app-icon.png",
    requirements: ["18+ years old", "Valid ID", "US residents only"],
    featured: true,
  },
  {
    id: 3,
    title: "Complete Shopping Survey",
    description: "Share your shopping preferences",
    reward: 2.75,
    provider: "Farly",
    category: "survey",
    difficulty: "Easy",
    timeEstimate: "5-10 min",
    rating: 4.3,
    completions: 2100,
    image: "/survey-clipboard-icon.png",
    requirements: ["Age 18-65", "Recent online purchases"],
    featured: false,
  },
  {
    id: 4,
    title: "Watch Product Demo Videos",
    description: "Watch 5 short promotional videos",
    reward: 1.5,
    provider: "Hangmyads",
    category: "video",
    difficulty: "Easy",
    timeEstimate: "15-20 min",
    rating: 4.1,
    completions: 3200,
    image: "/video-play-button.png",
    requirements: ["Stable internet", "Watch full videos"],
    featured: false,
  },
  {
    id: 5,
    title: "Try Premium Fitness App",
    description: "Download app and start 7-day trial",
    reward: 8.0,
    provider: "Offery",
    category: "app",
    difficulty: "Medium",
    timeEstimate: "20-30 min",
    rating: 4.7,
    completions: 650,
    image: "/placeholder-gyvar.png",
    requirements: ["iOS 14+", "Create profile", "Complete workout"],
    featured: true,
  },
  {
    id: 6,
    title: "Online Shopping Cashback",
    description: "Make purchase through our link",
    reward: 15.25,
    provider: "Torox",
    category: "shopping",
    difficulty: "Easy",
    timeEstimate: "Varies",
    rating: 4.9,
    completions: 420,
    image: "/shopping-cart-icon.png",
    requirements: ["Minimum $50 purchase", "New customers only"],
    featured: true,
  },
]

const providers = ["All", "Torox", "Adgem", "Farly", "Offery", "Hangmyads"]
const categories = ["All", "gaming", "financial", "survey", "video", "app", "shopping"]

export function OfferWall() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProvider, setSelectedProvider] = useState("All")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("reward")

  const filteredOffers = mockOffers
    .filter((offer) => {
      const matchesSearch = offer.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesProvider = selectedProvider === "All" || offer.provider === selectedProvider
      const matchesCategory = selectedCategory === "All" || offer.category === selectedCategory
      return matchesSearch && matchesProvider && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "reward":
          return b.reward - a.reward
        case "rating":
          return b.rating - a.rating
        case "time":
          return a.timeEstimate.localeCompare(b.timeEstimate)
        default:
          return 0
      }
    })

  const featuredOffers = filteredOffers.filter((offer) => offer.featured)
  const regularOffers = filteredOffers.filter((offer) => !offer.featured)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "gaming":
        return <Gamepad2 className="w-4 h-4" />
      case "financial":
        return <CreditCard className="w-4 h-4" />
      case "survey":
        return <Gift className="w-4 h-4" />
      case "video":
        return <Video className="w-4 h-4" />
      case "app":
        return <Smartphone className="w-4 h-4" />
      case "shopping":
        return <ShoppingCart className="w-4 h-4" />
      default:
        return <Gift className="w-4 h-4" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-500"
      case "Medium":
        return "bg-orange-500/20 text-orange-500"
      case "Hard":
        return "bg-red-500/20 text-red-500"
      default:
        return "bg-slate-500/20 text-slate-500"
    }
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-white mb-2">Offer Wall</h1>
          <p className="text-slate-300">Browse and complete offers from our trusted partners to earn rewards.</p>
        </div>

        {/* Filters */}
        <Card className="gradient-card border-slate-600 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search offers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
              />
            </div>

            <Select value={selectedProvider} onValueChange={setSelectedProvider}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Provider" />
              </SelectTrigger>
              <SelectContent>
                {providers.map((provider) => (
                  <SelectItem key={provider} value={provider}>
                    {provider}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="reward">Highest Reward</SelectItem>
                <SelectItem value="rating">Best Rating</SelectItem>
                <SelectItem value="time">Shortest Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Offer Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800 border-slate-600">
            <TabsTrigger value="all" className="data-[state=active]:bg-orange-500">
              All Offers ({filteredOffers.length})
            </TabsTrigger>
            <TabsTrigger value="featured" className="data-[state=active]:bg-orange-500">
              Featured ({featuredOffers.length})
            </TabsTrigger>
            <TabsTrigger value="high-paying" className="data-[state=active]:bg-orange-500">
              High Paying ({filteredOffers.filter((o) => o.reward >= 10).length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <OfferGrid
              offers={filteredOffers}
              getCategoryIcon={getCategoryIcon}
              getDifficultyColor={getDifficultyColor}
            />
          </TabsContent>

          <TabsContent value="featured" className="mt-6">
            <OfferGrid
              offers={featuredOffers}
              getCategoryIcon={getCategoryIcon}
              getDifficultyColor={getDifficultyColor}
            />
          </TabsContent>

          <TabsContent value="high-paying" className="mt-6">
            <OfferGrid
              offers={filteredOffers.filter((o) => o.reward >= 10)}
              getCategoryIcon={getCategoryIcon}
              getDifficultyColor={getDifficultyColor}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function OfferGrid({ offers, getCategoryIcon, getDifficultyColor }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {offers.map((offer: any) => (
        <Card
          key={offer.id}
          className="gradient-card border-slate-600 p-6 hover:border-orange-500/50 transition-all duration-300 group"
        >
          <div className="flex items-start space-x-4 mb-4">
            <img
              src={offer.image || "/placeholder.svg"}
              alt={offer.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className="border-slate-600 text-slate-300 text-xs">
                  {offer.provider}
                </Badge>
                {offer.featured && (
                  <Badge className="bg-orange-500/20 text-orange-500 text-xs">
                    <Star className="w-3 h-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
              <h3 className="font-serif font-semibold text-lg text-white mb-1 group-hover:text-orange-500 transition-colors">
                {offer.title}
              </h3>
            </div>
          </div>

          <p className="text-slate-300 text-sm mb-4 leading-relaxed">{offer.description}</p>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getCategoryIcon(offer.category)}
                <span className="text-slate-400 text-sm capitalize">{offer.category}</span>
              </div>
              <Badge className={getDifficultyColor(offer.difficulty)}>{offer.difficulty}</Badge>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-slate-400">
                <Clock className="w-4 h-4 mr-1" />
                {offer.timeEstimate}
              </div>
              <div className="flex items-center text-slate-400">
                <Star className="w-4 h-4 mr-1" />
                {offer.rating} ({offer.completions})
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-right">
              <p className="text-2xl font-bold text-orange-500">${offer.reward}</p>
              <p className="text-slate-400 text-xs">Reward</p>
            </div>
            <Button className="gradient-primary border-0 hover:opacity-90">
              Start Offer
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
