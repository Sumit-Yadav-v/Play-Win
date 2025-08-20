import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function OfferCardSkeleton() {
  return (
    <Card className="gradient-card border-slate-600 p-6">
      <div className="flex items-start space-x-4 mb-4">
        <Skeleton className="w-16 h-16 rounded-lg bg-slate-700" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-20 bg-slate-700" />
            <Skeleton className="h-4 w-16 bg-slate-700" />
          </div>
          <Skeleton className="h-5 w-3/4 bg-slate-700" />
        </div>
      </div>
      <Skeleton className="h-4 w-full mb-4 bg-slate-700" />
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-24 bg-slate-700" />
          <Skeleton className="h-4 w-16 bg-slate-700" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-20 bg-slate-700" />
          <Skeleton className="h-4 w-24 bg-slate-700" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-16 bg-slate-700" />
        <Skeleton className="h-10 w-24 bg-slate-700" />
      </div>
    </Card>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20 bg-slate-700" />
                <Skeleton className="h-8 w-16 bg-slate-700" />
                <Skeleton className="h-3 w-24 bg-slate-700" />
              </div>
              <Skeleton className="w-12 h-12 rounded-lg bg-slate-700" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function TransactionSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
          <div className="flex items-center space-x-4">
            <Skeleton className="w-10 h-10 rounded-lg bg-slate-700" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32 bg-slate-700" />
              <Skeleton className="h-3 w-24 bg-slate-700" />
              <Skeleton className="h-3 w-20 bg-slate-700" />
            </div>
          </div>
          <div className="text-right space-y-2">
            <Skeleton className="h-4 w-16 bg-slate-700" />
            <Skeleton className="h-4 w-12 bg-slate-700" />
          </div>
        </div>
      ))}
    </div>
  )
}
