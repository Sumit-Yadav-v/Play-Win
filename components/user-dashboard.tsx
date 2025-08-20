import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Clock, CheckCircle, Gift, Star, Calendar, ArrowUpRight, Coins } from "lucide-react"

export function UserDashboard() {
  const recentActivity = [
    { id: 1, type: "offer", title: "Download GameApp", reward: "$2.50", status: "completed", time: "2 hours ago" },
    { id: 2, type: "survey", title: "Product Survey", reward: "$1.25", status: "pending", time: "4 hours ago" },
    { id: 3, type: "game", title: "Puzzle Master Level 10", reward: "$5.00", status: "completed", time: "1 day ago" },
    {
      id: 4,
      type: "shopping",
      title: "Online Purchase Cashback",
      reward: "$3.75",
      status: "completed",
      time: "2 days ago",
    },
  ]

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-800/20">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h2 className="font-serif font-bold text-3xl text-white mb-2">Welcome back, Alex!</h2>
            <p className="text-slate-300">You're doing great! Keep earning and reach your goals.</p>
          </div>
          <div className="mt-4 lg:mt-0">
            <Button className="gradient-primary border-0 hover:opacity-90">
              <Gift className="w-4 h-4 mr-2" />
              Claim Daily Bonus
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Total Earnings</p>
                <p className="text-2xl font-bold text-white">$127.50</p>
                <p className="text-green-500 text-sm flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12.5% this month
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Coins className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </Card>

          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Pending</p>
                <p className="text-2xl font-bold text-white">$23.75</p>
                <p className="text-orange-500 text-sm flex items-center mt-1">
                  <Clock className="w-3 h-3 mr-1" />3 offers pending
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </Card>

          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Completed</p>
                <p className="text-2xl font-bold text-white">47</p>
                <p className="text-blue-500 text-sm flex items-center mt-1">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  This month
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </Card>

          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Rank</p>
                <p className="text-2xl font-bold text-white">#156</p>
                <p className="text-purple-500 text-sm flex items-center mt-1">
                  <Star className="w-3 h-3 mr-1" />
                  Silver tier
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card className="gradient-card border-slate-600 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-semibold text-xl text-white">Recent Activity</h3>
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center">
                        {activity.type === "offer" && <Gift className="w-5 h-5 text-orange-500" />}
                        {activity.type === "survey" && <CheckCircle className="w-5 h-5 text-blue-500" />}
                        {activity.type === "game" && <Star className="w-5 h-5 text-purple-500" />}
                        {activity.type === "shopping" && <TrendingUp className="w-5 h-5 text-green-500" />}
                      </div>
                      <div>
                        <p className="text-white font-medium">{activity.title}</p>
                        <p className="text-slate-400 text-sm flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">{activity.reward}</p>
                      <Badge
                        variant={activity.status === "completed" ? "default" : "secondary"}
                        className={
                          activity.status === "completed"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-orange-500/20 text-orange-500"
                        }
                      >
                        {activity.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Progress & Goals */}
          <div className="space-y-6">
            {/* Monthly Goal */}
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-lg text-white mb-4">Monthly Goal</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-white">$127.50 / $200.00</span>
                  </div>
                  <Progress value={63.75} className="h-2" />
                </div>
                <p className="text-slate-300 text-sm">You're 64% towards your monthly goal! Keep it up!</p>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-lg text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                >
                  <Gift className="w-4 h-4 mr-2" />
                  Browse New Offers
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Check Leaderboard
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                >
                  <Coins className="w-4 h-4 mr-2" />
                  Request Withdrawal
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
