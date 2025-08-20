import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import { User, Wallet } from "lucide-react"

export function Header() {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif font-bold text-xl text-white">EarnHub</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </a>
            <a href="/offers" className="text-slate-300 hover:text-white transition-colors">
              Offers
            </a>
            <a href="/withdraw" className="text-slate-300 hover:text-white transition-colors">
              Withdraw
            </a>
            <a href="/security" className="text-slate-300 hover:text-white transition-colors">
              Security
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors">
              Support
            </a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-slate-700/50 px-3 py-1.5 rounded-lg">
              <Wallet className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium">$127.50</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
            >
              <User className="w-4 h-4 mr-2" />
              Login
            </Button>
            <Button size="sm" className="gradient-primary border-0 hover:opacity-90 hidden sm:flex">
              Sign Up
            </Button>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
