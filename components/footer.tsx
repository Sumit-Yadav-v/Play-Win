import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Wallet, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif font-bold text-xl text-white">EarnHub</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              The most trusted platform for earning money online. Complete offers, play games, and get paid instantly.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="p-2">
                <Facebook className="w-4 h-4 text-slate-400 hover:text-white" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Twitter className="w-4 h-4 text-slate-400 hover:text-white" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Instagram className="w-4 h-4 text-slate-400 hover:text-white" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Youtube className="w-4 h-4 text-slate-400 hover:text-white" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              <a href="/offers" className="block text-slate-300 hover:text-white text-sm transition-colors">
                Browse Offers
              </a>
              <a href="/withdraw" className="block text-slate-300 hover:text-white text-sm transition-colors">
                Withdraw Earnings
              </a>
              <a href="/leaderboard" className="block text-slate-300 hover:text-white text-sm transition-colors">
                Leaderboard
              </a>
              <a href="/referrals" className="block text-slate-300 hover:text-white text-sm transition-colors">
                Refer Friends
              </a>
              <a href="/faq" className="block text-slate-300 hover:text-white text-sm transition-colors">
                FAQ
              </a>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-white">Support</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">support@earnhub.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">+964 770 123 4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">Baghdad, Iraq</span>
              </div>
            </div>
            <div className="space-y-2">
              <a href="/privacy" className="block text-slate-300 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="block text-slate-300 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-white">Stay Updated</h3>
            <p className="text-slate-300 text-sm">Subscribe to get the latest offers and platform updates.</p>
            <div className="space-y-2">
              <Input
                placeholder="Enter your email"
                className="bg-slate-800 border-slate-600 text-white placeholder-slate-400"
              />
              <Button className="w-full gradient-primary border-0 hover:opacity-90">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">© 2024 EarnHub. All rights reserved.</p>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-slate-400">Trusted by 50,000+ users</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">$2.5M+ paid out</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
