import { Header } from "@/components/header"
import { OfferWall } from "@/components/offer-wall"
import { ProviderStats } from "@/components/provider-stats"
import { Footer } from "@/components/footer"

export default function OffersPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <OfferWall />
        <ProviderStats />
      </main>
      <Footer />
    </div>
  )
}
