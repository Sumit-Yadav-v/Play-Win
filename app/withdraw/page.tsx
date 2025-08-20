import { Header } from "@/components/header"
import { WithdrawalSystem } from "@/components/withdrawal-system"
import { Footer } from "@/components/footer"

export default function WithdrawPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <WithdrawalSystem />
      </main>
      <Footer />
    </div>
  )
}
