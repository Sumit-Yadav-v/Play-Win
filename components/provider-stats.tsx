import { Card } from "@/components/ui/card"

const providerStats = [
  {
    name: "Torox",
    logo: "/generic-abstract-logo.png",
    totalOffers: 156,
    avgReward: 8.25,
    completionRate: 94,
    payoutTime: "24-48h",
    rating: 4.8,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Adgem",
    logo: "/adgem-logo.png",
    totalOffers: 89,
    avgReward: 12.5,
    completionRate: 91,
    payoutTime: "12-24h",
    rating: 4.6,
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Farly",
    logo: "/farly-logo.png",
    totalOffers: 203,
    avgReward: 3.75,
    completionRate: 96,
    payoutTime: "1-6h",
    rating: 4.4,
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Offery",
    logo: "/generic-abstract-logo.png",
    totalOffers: 67,
    avgReward: 15.0,
    completionRate: 88,
    payoutTime: "24-72h",
    rating: 4.7,
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Hangmyads",
    logo: "/hangmyads-logo.png",
    totalOffers: 134,
    avgReward: 2.25,
    completionRate: 98,
    payoutTime: "1-3h",
    rating: 4.2,
    color: "from-yellow-500 to-orange-500",
  },
]

export function ProviderStats() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-800/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl text-white mb-4">Our Trusted Partners</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We work with the industry's leading offer wall providers to bring you the best earning opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {providerStats.map((provider, index) => (
            <Card key={index} className="gradient-card border-slate-600 p-6 text-center">
              <div
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${provider.color} flex items-center justify-center mx-auto mb-4`}
              >
                <img src={provider.logo || "/placeholder.svg"} alt={`${provider.name} logo`} className="w-8 h-8" />
              </div>

              <h3 className="font-serif font-semibold text-lg text-white mb-3">{provider.name}</h3>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Offers:</span>
                  <span className="text-white font-medium">{provider.totalOffers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Avg Reward:</span>
                  <span className="text-orange-500 font-medium">${provider.avgReward}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Success Rate:</span>
                  <span className="text-green-500 font-medium">{provider.completionRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Payout:</span>
                  <span className="text-white font-medium">{provider.payoutTime}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="flex items-center justify-center space-x-1">
                  <span className="text-yellow-500 text-lg">★</span>
                  <span className="text-white font-medium">{provider.rating}</span>
                  <span className="text-slate-400 text-sm">rating</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
