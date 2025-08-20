import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Gamepad2, ShoppingCart, CreditCard, Smartphone, Video, Gift } from "lucide-react"

const categories = [
  {
    icon: Gamepad2,
    title: "Gaming Offers",
    description: "Play mobile games and earn rewards",
    earnings: "Up to $50",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: ShoppingCart,
    title: "Shopping Deals",
    description: "Get cashback on your purchases",
    earnings: "Up to $25",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: CreditCard,
    title: "Financial Services",
    description: "Sign up for apps and services",
    earnings: "Up to $100",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Smartphone,
    title: "App Downloads",
    description: "Download and try new apps",
    earnings: "Up to $15",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Video,
    title: "Watch Videos",
    description: "Watch ads and promotional content",
    earnings: "Up to $5",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Gift,
    title: "Surveys & More",
    description: "Complete surveys and micro tasks",
    earnings: "Up to $20",
    color: "from-indigo-500 to-purple-500",
  },
]

export function OfferCategories() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white mb-4">Earning Opportunities</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Choose from hundreds of offers across multiple categories and start earning today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={index}
                className="gradient-card border-slate-600 p-6 hover:border-orange-500/50 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif font-semibold text-lg text-white mb-2 group-hover:text-orange-500 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-slate-300 text-sm mb-3 leading-relaxed">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-orange-500 font-medium text-sm">{category.earnings}</span>
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white p-0 h-auto">
                        View Offers →
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="gradient-primary border-0 hover:opacity-90">
            Browse All Offers
          </Button>
        </div>
      </div>
    </section>
  )
}
