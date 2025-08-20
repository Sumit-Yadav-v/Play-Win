"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Smartphone,
  Bitcoin,
  Gamepad2,
  CreditCard,
  Wallet,
  Clock,
  CheckCircle,
  AlertCircle,
  DollarSign,
  ArrowRight,
} from "lucide-react"

const paymentMethods = [
  {
    id: "asiacell",
    name: "Asiacell",
    icon: Smartphone,
    type: "Mobile Credit",
    minAmount: 5,
    maxAmount: 100,
    fee: "2%",
    processingTime: "5-15 minutes",
    description: "Top up your Asiacell mobile number",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "zain",
    name: "Zain",
    icon: Smartphone,
    type: "Mobile Credit",
    minAmount: 5,
    maxAmount: 100,
    fee: "2%",
    processingTime: "5-15 minutes",
    description: "Top up your Zain mobile number",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "binance",
    name: "Binance",
    icon: Bitcoin,
    type: "Cryptocurrency",
    minAmount: 10,
    maxAmount: 1000,
    fee: "1%",
    processingTime: "10-30 minutes",
    description: "Withdraw to your Binance wallet",
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "pubg",
    name: "PUBG UC",
    icon: Gamepad2,
    type: "Gaming Currency",
    minAmount: 3,
    maxAmount: 200,
    fee: "3%",
    processingTime: "1-6 hours",
    description: "Get PUBG Unknown Cash directly",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "kicard",
    name: "Ki Card Al-Rafidain",
    icon: CreditCard,
    type: "Bank Card",
    minAmount: 20,
    maxAmount: 500,
    fee: "2.5%",
    processingTime: "24-48 hours",
    description: "Transfer to your Al-Rafidain bank card",
    color: "from-green-500 to-emerald-500",
  },
]

const recentTransactions = [
  {
    id: "TXN001",
    method: "Asiacell",
    amount: 25.0,
    fee: 0.5,
    status: "completed",
    date: "2024-01-15",
    reference: "07901234567",
  },
  {
    id: "TXN002",
    method: "Binance",
    amount: 50.0,
    fee: 0.5,
    status: "processing",
    date: "2024-01-14",
    reference: "binance@email.com",
  },
  {
    id: "TXN003",
    method: "PUBG UC",
    amount: 15.0,
    fee: 0.45,
    status: "completed",
    date: "2024-01-13",
    reference: "PlayerID123",
  },
  {
    id: "TXN004",
    method: "Zain",
    amount: 30.0,
    fee: 0.6,
    status: "failed",
    date: "2024-01-12",
    reference: "07701234567",
  },
]

export function WithdrawalSystem() {
  const [selectedMethod, setSelectedMethod] = useState<string>("")
  const [amount, setAmount] = useState<string>("")
  const [accountDetails, setAccountDetails] = useState<string>("")
  const [userBalance] = useState(127.5) // Mock user balance

  const selectedPaymentMethod = paymentMethods.find((method) => method.id === selectedMethod)

  const calculateFee = (amount: number, feePercentage: string) => {
    const fee = Number.parseFloat(feePercentage.replace("%", "")) / 100
    return amount * fee
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "processing":
        return <Clock className="w-4 h-4 text-orange-500" />
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-slate-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-500"
      case "processing":
        return "bg-orange-500/20 text-orange-500"
      case "failed":
        return "bg-red-500/20 text-red-500"
      default:
        return "bg-slate-500/20 text-slate-500"
    }
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-white mb-2">Withdraw Earnings</h1>
          <p className="text-slate-300">Choose your preferred withdrawal method and cash out your earnings.</p>
        </div>

        {/* Balance Card */}
        <Card className="gradient-card border-slate-600 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-1">Available Balance</p>
              <p className="text-4xl font-bold text-white">${userBalance.toFixed(2)}</p>
              <p className="text-green-500 text-sm mt-1">Ready for withdrawal</p>
            </div>
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center">
              <Wallet className="w-8 h-8 text-white" />
            </div>
          </div>
        </Card>

        <Tabs defaultValue="withdraw" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-slate-800 border-slate-600">
            <TabsTrigger value="withdraw" className="data-[state=active]:bg-orange-500">
              New Withdrawal
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-orange-500">
              Transaction History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="withdraw" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Payment Methods */}
              <div className="lg:col-span-2">
                <Card className="gradient-card border-slate-600 p-6">
                  <h3 className="font-serif font-semibold text-xl text-white mb-6">Select Payment Method</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {paymentMethods.map((method) => {
                      const Icon = method.icon
                      return (
                        <div
                          key={method.id}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                            selectedMethod === method.id
                              ? "border-orange-500 bg-orange-500/10"
                              : "border-slate-600 hover:border-slate-500"
                          }`}
                          onClick={() => setSelectedMethod(method.id)}
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-12 h-12 rounded-lg bg-gradient-to-r ${method.color} flex items-center justify-center`}
                            >
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-white">{method.name}</h4>
                              <p className="text-slate-400 text-sm">{method.type}</p>
                            </div>
                          </div>
                          <div className="mt-3 text-xs text-slate-400">
                            <p>
                              Min: ${method.minAmount} • Fee: {method.fee}
                            </p>
                            <p>{method.processingTime}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Withdrawal Form */}
                  {selectedMethod && selectedPaymentMethod && (
                    <div className="space-y-6">
                      <div className="p-4 bg-slate-700/30 rounded-lg">
                        <h4 className="font-semibold text-white mb-2">{selectedPaymentMethod.name}</h4>
                        <p className="text-slate-300 text-sm">{selectedPaymentMethod.description}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="amount" className="text-white">
                            Amount (USD)
                          </Label>
                          <Input
                            id="amount"
                            type="number"
                            placeholder={`Min $${selectedPaymentMethod.minAmount}`}
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                          <p className="text-slate-400 text-xs mt-1">
                            Min: ${selectedPaymentMethod.minAmount} • Max: ${selectedPaymentMethod.maxAmount}
                          </p>
                        </div>

                        <div>
                          <Label htmlFor="account" className="text-white">
                            {selectedMethod === "asiacell" || selectedMethod === "zain"
                              ? "Mobile Number"
                              : selectedMethod === "binance"
                                ? "Binance Email"
                                : selectedMethod === "pubg"
                                  ? "Player ID"
                                  : "Card Number"}
                          </Label>
                          <Input
                            id="account"
                            placeholder={
                              selectedMethod === "asiacell" || selectedMethod === "zain"
                                ? "07901234567"
                                : selectedMethod === "binance"
                                  ? "your@email.com"
                                  : selectedMethod === "pubg"
                                    ? "PlayerID123"
                                    : "1234-5678-9012-3456"
                            }
                            value={accountDetails}
                            onChange={(e) => setAccountDetails(e.target.value)}
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        </div>
                      </div>

                      {amount && Number.parseFloat(amount) > 0 && (
                        <div className="p-4 bg-slate-700/30 rounded-lg">
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Amount:</span>
                              <span className="text-white">${Number.parseFloat(amount).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Fee ({selectedPaymentMethod.fee}):</span>
                              <span className="text-white">
                                ${calculateFee(Number.parseFloat(amount), selectedPaymentMethod.fee).toFixed(2)}
                              </span>
                            </div>
                            <div className="flex justify-between border-t border-slate-600 pt-2">
                              <span className="text-white font-semibold">You'll receive:</span>
                              <span className="text-orange-500 font-semibold">
                                $
                                {(
                                  Number.parseFloat(amount) -
                                  calculateFee(Number.parseFloat(amount), selectedPaymentMethod.fee)
                                ).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      <Button
                        className="w-full gradient-primary border-0 hover:opacity-90"
                        disabled={
                          !amount ||
                          !accountDetails ||
                          Number.parseFloat(amount) < selectedPaymentMethod.minAmount ||
                          Number.parseFloat(amount) > userBalance
                        }
                      >
                        Process Withdrawal
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}
                </Card>
              </div>

              {/* Quick Stats */}
              <div className="space-y-6">
                <Card className="gradient-card border-slate-600 p-6">
                  <h3 className="font-serif font-semibold text-lg text-white mb-4">Withdrawal Stats</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Total Withdrawn</span>
                      <span className="text-white font-semibold">$1,247.50</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">This Month</span>
                      <span className="text-white font-semibold">$127.50</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Pending</span>
                      <span className="text-orange-500 font-semibold">$50.00</span>
                    </div>
                  </div>
                </Card>

                <Card className="gradient-card border-slate-600 p-6">
                  <h3 className="font-serif font-semibold text-lg text-white mb-4">Popular Methods</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Smartphone className="w-4 h-4 text-blue-500" />
                        <span className="text-slate-300">Asiacell</span>
                      </div>
                      <span className="text-slate-400 text-sm">45%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Bitcoin className="w-4 h-4 text-yellow-500" />
                        <span className="text-slate-300">Binance</span>
                      </div>
                      <span className="text-slate-400 text-sm">30%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Gamepad2 className="w-4 h-4 text-orange-500" />
                        <span className="text-slate-300">PUBG UC</span>
                      </div>
                      <span className="text-slate-400 text-sm">25%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-xl text-white mb-6">Transaction History</h3>

              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{transaction.method}</p>
                        <p className="text-slate-400 text-sm">{transaction.reference}</p>
                        <p className="text-slate-400 text-xs">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">${transaction.amount.toFixed(2)}</p>
                      <p className="text-slate-400 text-xs">Fee: ${transaction.fee.toFixed(2)}</p>
                      <div className="flex items-center justify-end space-x-2 mt-1">
                        {getStatusIcon(transaction.status)}
                        <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
