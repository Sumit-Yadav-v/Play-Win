"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  AlertTriangle,
  Eye,
  Globe,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Users,
  Activity,
} from "lucide-react"

const securityAlerts = [
  {
    id: 1,
    type: "suspicious_activity",
    severity: "high",
    message: "Multiple accounts detected from same IP",
    user: "user_12345",
    timestamp: "2024-01-15 14:30",
    status: "investigating",
  },
  {
    id: 2,
    type: "rapid_completion",
    severity: "medium",
    message: "Unusually fast offer completion rate",
    user: "user_67890",
    timestamp: "2024-01-15 13:45",
    status: "flagged",
  },
  {
    id: 3,
    type: "device_change",
    severity: "low",
    message: "Login from new device detected",
    user: "user_54321",
    timestamp: "2024-01-15 12:20",
    status: "verified",
  },
]

const userVerificationLevels = [
  {
    level: "Basic",
    requirements: ["Email verification", "Phone number"],
    withdrawalLimit: 50,
    completed: true,
    color: "text-green-500",
  },
  {
    level: "Standard",
    requirements: ["ID verification", "Address proof"],
    withdrawalLimit: 200,
    completed: true,
    color: "text-blue-500",
  },
  {
    level: "Premium",
    requirements: ["Video call verification", "Bank statement"],
    withdrawalLimit: 1000,
    completed: false,
    color: "text-purple-500",
  },
]

const fraudMetrics = {
  totalUsers: 50234,
  flaggedAccounts: 127,
  blockedIPs: 45,
  suspiciousTransactions: 23,
  fraudPrevented: 12450,
}

export function SecurityDashboard() {
  const [selectedAlert, setSelectedAlert] = useState<string>("")

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500/20 text-red-500"
      case "medium":
        return "bg-orange-500/20 text-orange-500"
      case "low":
        return "bg-yellow-500/20 text-yellow-500"
      default:
        return "bg-slate-500/20 text-slate-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "investigating":
        return <Eye className="w-4 h-4 text-orange-500" />
      case "flagged":
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-slate-500" />
    }
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-white mb-2">Security Center</h1>
          <p className="text-slate-300">
            Monitor and manage platform security, fraud prevention, and user verification.
          </p>
        </div>

        {/* Security Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Active Users</p>
                <p className="text-2xl font-bold text-white">{fraudMetrics.totalUsers.toLocaleString()}</p>
                <p className="text-green-500 text-sm flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +5.2% this week
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </Card>

          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Flagged Accounts</p>
                <p className="text-2xl font-bold text-white">{fraudMetrics.flaggedAccounts}</p>
                <p className="text-orange-500 text-sm flex items-center mt-1">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Requires review
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </Card>

          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Blocked IPs</p>
                <p className="text-2xl font-bold text-white">{fraudMetrics.blockedIPs}</p>
                <p className="text-red-500 text-sm flex items-center mt-1">
                  <Shield className="w-3 h-3 mr-1" />
                  Auto-blocked
                </p>
              </div>
              <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-red-500" />
              </div>
            </div>
          </Card>

          <Card className="gradient-card border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Fraud Prevented</p>
                <p className="text-2xl font-bold text-white">${fraudMetrics.fraudPrevented.toLocaleString()}</p>
                <p className="text-blue-500 text-sm flex items-center mt-1">
                  <Activity className="w-3 h-3 mr-1" />
                  This month
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="alerts" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border-slate-600">
            <TabsTrigger value="alerts" className="data-[state=active]:bg-orange-500">
              Security Alerts
            </TabsTrigger>
            <TabsTrigger value="verification" className="data-[state=active]:bg-orange-500">
              User Verification
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="data-[state=active]:bg-orange-500">
              Activity Monitor
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-orange-500">
              Security Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="mt-6">
            <Card className="gradient-card border-slate-600 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-semibold text-xl text-white">Recent Security Alerts</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                >
                  View All Alerts
                </Button>
              </div>

              <div className="space-y-4">
                {securityAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAlert(alert.id.toString())}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center">
                        {getStatusIcon(alert.status)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{alert.message}</p>
                        <p className="text-slate-400 text-sm">User: {alert.user}</p>
                        <p className="text-slate-400 text-xs">{alert.timestamp}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                      <p className="text-slate-400 text-xs mt-1 capitalize">{alert.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="verification" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="gradient-card border-slate-600 p-6">
                <h3 className="font-serif font-semibold text-xl text-white mb-6">Verification Levels</h3>

                <div className="space-y-6">
                  {userVerificationLevels.map((level, index) => (
                    <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className={`font-semibold ${level.color}`}>{level.level} Verification</h4>
                        <div className="flex items-center space-x-2">
                          {level.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-slate-500" />
                          )}
                          <span className="text-slate-400 text-sm">Limit: ${level.withdrawalLimit}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {level.requirements.map((req, reqIndex) => (
                          <div key={reqIndex} className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-slate-500 rounded-full" />
                            <span className="text-slate-300">{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="gradient-card border-slate-600 p-6">
                <h3 className="font-serif font-semibold text-xl text-white mb-6">Verification Statistics</h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Basic Verified</span>
                      <span className="text-white">89%</span>
                    </div>
                    <Progress value={89} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Standard Verified</span>
                      <span className="text-white">67%</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Premium Verified</span>
                      <span className="text-white">23%</span>
                    </div>
                    <Progress value={23} className="h-2" />
                  </div>

                  <div className="pt-4 border-t border-slate-700">
                    <h4 className="font-semibold text-white mb-3">Pending Verifications</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">ID Documents</span>
                        <span className="text-orange-500">47 pending</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Address Proof</span>
                        <span className="text-orange-500">23 pending</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Video Calls</span>
                        <span className="text-orange-500">12 pending</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="monitoring" className="mt-6">
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-xl text-white mb-6">Real-time Activity Monitor</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-4 bg-slate-700/30 rounded-lg text-center">
                  <Globe className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">156</p>
                  <p className="text-slate-400 text-sm">Active Sessions</p>
                </div>
                <div className="p-4 bg-slate-700/30 rounded-lg text-center">
                  <Activity className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">89</p>
                  <p className="text-slate-400 text-sm">Offers in Progress</p>
                </div>
                <div className="p-4 bg-slate-700/30 rounded-lg text-center">
                  <AlertTriangle className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">3</p>
                  <p className="text-slate-400 text-sm">Suspicious Activities</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-white">Recent Activity Log</h4>
                <div className="space-y-2 text-sm max-h-64 overflow-y-auto">
                  <div className="flex items-center justify-between p-2 bg-slate-700/20 rounded">
                    <span className="text-slate-300">User login from new IP: 192.168.1.100</span>
                    <span className="text-slate-400">2 min ago</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-700/20 rounded">
                    <span className="text-slate-300">Offer completion rate spike detected</span>
                    <span className="text-slate-400">5 min ago</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-700/20 rounded">
                    <span className="text-slate-300">Multiple accounts from same device flagged</span>
                    <span className="text-slate-400">8 min ago</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-700/20 rounded">
                    <span className="text-slate-300">Withdrawal request above threshold</span>
                    <span className="text-slate-400">12 min ago</span>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="gradient-card border-slate-600 p-6">
                <h3 className="font-serif font-semibold text-xl text-white mb-6">Security Configuration</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Two-Factor Authentication</p>
                      <p className="text-slate-400 text-sm">Require 2FA for all withdrawals</p>
                    </div>
                    <Button size="sm" className="gradient-primary border-0">
                      Enabled
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">IP Whitelisting</p>
                      <p className="text-slate-400 text-sm">Allow only approved IP addresses</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 bg-transparent">
                      Configure
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Device Fingerprinting</p>
                      <p className="text-slate-400 text-sm">Track unique device characteristics</p>
                    </div>
                    <Button size="sm" className="gradient-primary border-0">
                      Active
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Rate Limiting</p>
                      <p className="text-slate-400 text-sm">Limit offer completion frequency</p>
                    </div>
                    <Button size="sm" className="gradient-primary border-0">
                      Enabled
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="gradient-card border-slate-600 p-6">
                <h3 className="font-serif font-semibold text-xl text-white mb-6">Fraud Detection Rules</h3>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-medium">Multiple Accounts Detection</p>
                      <Badge className="bg-green-500/20 text-green-500">Active</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">Flag users with multiple accounts from same IP/device</p>
                  </div>

                  <div className="p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-medium">Rapid Completion Detection</p>
                      <Badge className="bg-green-500/20 text-green-500">Active</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">Monitor unusually fast offer completion rates</p>
                  </div>

                  <div className="p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-medium">Withdrawal Pattern Analysis</p>
                      <Badge className="bg-green-500/20 text-green-500">Active</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">Analyze withdrawal patterns for suspicious behavior</p>
                  </div>

                  <div className="p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-medium">Geolocation Verification</p>
                      <Badge className="bg-orange-500/20 text-orange-500">Pending</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">Verify user location matches registration data</p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
