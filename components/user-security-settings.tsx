"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Shield, Smartphone, Key, Globe, Eye, EyeOff, CheckCircle, AlertTriangle } from "lucide-react"

export function UserSecuritySettings() {
  const [showPassword, setShowPassword] = useState(false)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [loginAlerts, setLoginAlerts] = useState(true)

  const securityScore = 85

  const recentLogins = [
    {
      device: "Chrome on Windows",
      location: "Baghdad, Iraq",
      ip: "192.168.1.100",
      time: "2 hours ago",
      status: "current",
    },
    {
      device: "Mobile App on Android",
      location: "Baghdad, Iraq",
      ip: "192.168.1.101",
      time: "1 day ago",
      status: "success",
    },
    {
      device: "Firefox on Windows",
      location: "Basra, Iraq",
      ip: "10.0.0.50",
      time: "3 days ago",
      status: "suspicious",
    },
  ]

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-white mb-2">Account Security</h1>
          <p className="text-slate-300">Manage your account security settings and monitor login activity.</p>
        </div>

        {/* Security Score */}
        <Card className="gradient-card border-slate-600 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-semibold text-xl text-white mb-2">Security Score</h3>
              <p className="text-slate-300">Your account security level based on enabled features</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full border-4 border-orange-500 flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-white">{securityScore}</span>
              </div>
              <Badge className="bg-orange-500/20 text-orange-500">Good</Badge>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Security Settings */}
          <div className="space-y-6">
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-lg text-white mb-6">Security Settings</h3>

              <div className="space-y-6">
                {/* Password Change */}
                <div>
                  <Label htmlFor="current-password" className="text-white mb-2 block">
                    Current Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="current-password"
                      type={showPassword ? "text" : "password"}
                      className="bg-slate-700 border-slate-600 text-white pr-10"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 h-auto"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 text-slate-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-slate-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="new-password" className="text-white mb-2 block">
                    New Password
                  </Label>
                  <Input id="new-password" type="password" className="bg-slate-700 border-slate-600 text-white" />
                </div>

                <Button className="w-full gradient-primary border-0 hover:opacity-90">
                  <Key className="w-4 h-4 mr-2" />
                  Update Password
                </Button>

                {/* Two-Factor Authentication */}
                <div className="pt-6 border-t border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-white font-medium">Two-Factor Authentication</p>
                      <p className="text-slate-400 text-sm">Add an extra layer of security to your account</p>
                    </div>
                    <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                  </div>

                  {!twoFactorEnabled && (
                    <Button
                      variant="outline"
                      className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                    >
                      <Smartphone className="w-4 h-4 mr-2" />
                      Setup 2FA
                    </Button>
                  )}

                  {twoFactorEnabled && (
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-green-500 text-sm">2FA is enabled and active</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Notification Settings */}
                <div className="pt-6 border-t border-slate-700">
                  <h4 className="text-white font-medium mb-4">Notification Preferences</h4>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Email Notifications</p>
                        <p className="text-slate-400 text-sm">Receive security alerts via email</p>
                      </div>
                      <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Login Alerts</p>
                        <p className="text-slate-400 text-sm">Get notified of new device logins</p>
                      </div>
                      <Switch checked={loginAlerts} onCheckedChange={setLoginAlerts} />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Login Activity */}
          <div className="space-y-6">
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-lg text-white mb-6">Recent Login Activity</h3>

              <div className="space-y-4">
                {recentLogins.map((login, index) => (
                  <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-slate-600 rounded-lg flex items-center justify-center">
                          {login.status === "current" ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : login.status === "suspicious" ? (
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                          ) : (
                            <Globe className="w-5 h-5 text-blue-500" />
                          )}
                        </div>
                        <div>
                          <p className="text-white font-medium">{login.device}</p>
                          <p className="text-slate-400 text-sm">{login.location}</p>
                          <p className="text-slate-400 text-xs">IP: {login.ip}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-400 text-sm">{login.time}</p>
                        <Badge
                          className={
                            login.status === "current"
                              ? "bg-green-500/20 text-green-500"
                              : login.status === "suspicious"
                                ? "bg-red-500/20 text-red-500"
                                : "bg-blue-500/20 text-blue-500"
                          }
                        >
                          {login.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
              >
                View All Activity
              </Button>
            </Card>

            {/* Security Recommendations */}
            <Card className="gradient-card border-slate-600 p-6">
              <h3 className="font-serif font-semibold text-lg text-white mb-6">Security Recommendations</h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Enable Two-Factor Authentication</p>
                    <p className="text-slate-400 text-sm">Secure your account with 2FA for better protection</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Key className="w-5 h-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Use Strong Password</p>
                    <p className="text-slate-400 text-sm">Update to a stronger password with special characters</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Monitor Login Locations</p>
                    <p className="text-slate-400 text-sm">Review and report any suspicious login attempts</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
