"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Gift, Wallet, AlertCircle, Search } from "lucide-react"

export function NoOffersFound() {
  return (
    <Card className="gradient-card border-slate-600 p-12 text-center">
      <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
        <Search className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="font-serif font-semibold text-xl text-white mb-2">No Offers Found</h3>
      <p className="text-slate-300 mb-6 max-w-md mx-auto">
        We couldn't find any offers matching your criteria. Try adjusting your filters or check back later for new
        opportunities.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent">
          Clear Filters
        </Button>
        <Button className="gradient-primary border-0 hover:opacity-90">Browse All Offers</Button>
      </div>
    </Card>
  )
}

export function NoTransactions() {
  return (
    <Card className="gradient-card border-slate-600 p-12 text-center">
      <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
        <Wallet className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="font-serif font-semibold text-xl text-white mb-2">No Transactions Yet</h3>
      <p className="text-slate-300 mb-6 max-w-md mx-auto">
        You haven't made any withdrawals yet. Complete some offers to start earning and then withdraw your earnings.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent">
          <Gift className="w-4 h-4 mr-2" />
          Browse Offers
        </Button>
        <Button className="gradient-primary border-0 hover:opacity-90">
          <Wallet className="w-4 h-4 mr-2" />
          Learn About Withdrawals
        </Button>
      </div>
    </Card>
  )
}

export function ErrorState({ title, message, onRetry }: { title: string; message: string; onRetry?: () => void }) {
  return (
    <Card className="gradient-card border-slate-600 p-12 text-center">
      <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-8 h-8 text-red-500" />
      </div>
      <h3 className="font-serif font-semibold text-xl text-white mb-2">{title}</h3>
      <p className="text-slate-300 mb-6 max-w-md mx-auto">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} className="gradient-primary border-0 hover:opacity-90">
          Try Again
        </Button>
      )}
    </Card>
  )
}
