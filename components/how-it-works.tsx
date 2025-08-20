import { Card } from "@/components/ui/card"
import { UserPlus, Search, CheckCircle, DollarSign } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up for free in less than 30 seconds. No credit card required.",
    step: "01",
  },
  {
    icon: Search,
    title: "Choose Offers",
    description: "Browse through hundreds of available offers and select the ones you like.",
    step: "02",
  },
  {
    icon: CheckCircle,
    title: "Complete Tasks",
    description: "Follow simple instructions to complete offers and earn points instantly.",
    step: "03",
  },
  {
    icon: DollarSign,
    title: "Get Paid",
    description: "Withdraw your earnings via multiple payment methods including PayPal, crypto, and gift cards.",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white mb-4">How It Works</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Start earning money in just 4 simple steps. It's that easy!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card key={index} className="gradient-card border-slate-600 p-6 text-center relative overflow-hidden">
                {/* Step Number */}
                <div className="absolute top-4 right-4 text-6xl font-bold text-slate-700/20">{step.step}</div>

                {/* Icon */}
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-serif font-semibold text-xl text-white mb-3">{step.title}</h3>
                <p className="text-slate-300 leading-relaxed">{step.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
