import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { OfferCategories } from "@/components/offer-categories"
import { UserDashboard } from "@/components/user-dashboard"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <HowItWorks />
        <OfferCategories />
        <UserDashboard />
      </main>
      <Footer />
    </div>
  )
}
