import { Header } from "@/components/header"
import { SecurityDashboard } from "@/components/security-dashboard"
import { Footer } from "@/components/footer"

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <SecurityDashboard />
      </main>
      <Footer />
    </div>
  )
}
