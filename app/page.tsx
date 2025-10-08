"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  ExternalLink,
  Upload,
  Download,
  RotateCcw,
  ChevronDown,
  Settings,
  User,
  LogOut,
  Monitor,
  Smartphone,
  Square,
  RectangleHorizontal,
  RectangleVertical,
  Globe,
  Camera,
  MousePointer,
  Loader2,
  CheckCircle,
  Video,
  Zap,
  Crown,
  Trash2,
  Bell,
  Shield,
  CreditCard,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Component() {
  const [currentStep, setCurrentStep] = useState(1)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [selectedRatio, setSelectedRatio] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [isRendering, setIsRendering] = useState(false)
  const [renderProgress, setRenderProgress] = useState(0)
  const [renderedVideo, setRenderedVideo] = useState<string | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
      if (!validTypes.includes(file.type)) {
        alert("Please upload a valid image file (JPG, PNG, WebP)")
        return
      }

      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB")
        return
      }

      setUploadedFile(file)
    }
  }

  const handleUpload = async () => {
    if (!uploadedFile) return

    setIsUploading(true)
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsUploading(false)
    setCurrentStep(2)
  }

  const handleRenderVideo = async () => {
    if (!selectedRatio) return

    setIsRendering(true)
    setRenderProgress(0)

    // Simulate rendering progress
    const interval = setInterval(() => {
      setRenderProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsRendering(false)
          setRenderedVideo("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cb0W2o4hD7ZVQi-ToTmFn_output-6jVNfpQXrdcXvTZQ00xgOCXzV38TbI.mp4") // Mock video
          setCurrentStep(3)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const resetProcess = () => {
    setCurrentStep(1)
    setUploadedFile(null)
    setSelectedRatio("")
    setIsUploading(false)
    setIsRendering(false)
    setRenderProgress(0)
    setRenderedVideo(null)
  }

  const aspectRatios = [
    { value: "16:9", label: "16:9 Landscape", icon: RectangleHorizontal, description: "YouTube, TV" },
    { value: "9:16", label: "9:16 Portrait", icon: RectangleVertical, description: "Instagram Stories, TikTok" },
    { value: "1:1", label: "1:1 Square", icon: Square, description: "Instagram Posts" },
    { value: "21:9", label: "21:9 Cinematic", icon: Monitor, description: "Widescreen" },
    { value: "4:5", label: "4:5 Mobile", icon: Smartphone, description: "Mobile optimized" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link className="flex items-center space-x-3" href="/">
              <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-sm" />
              </div>
              <span className="text-xl font-light tracking-wide">GeoVista</span>
            </Link>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {/* Credits */}
              <div className="flex items-center space-x-2 bg-emerald-50 px-3 py-1 rounded-full">
                <Zap className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700">47 credits</span>
              </div>

              {/* User dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => setShowSettings(true)}>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setShowProfile(true)}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Settings Dialog */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Settings
            </DialogTitle>
            <DialogDescription>Manage your account preferences and application settings.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Notifications */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Notifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-notifications" className="text-sm">
                    Email notifications
                  </Label>
                  <Switch id="email-notifications" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="render-complete" className="text-sm">
                    Render completion alerts
                  </Label>
                  <Switch id="render-complete" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="credit-alerts" className="text-sm">
                    Low credit alerts
                  </Label>
                  <Switch id="credit-alerts" defaultChecked />
                </div>
              </div>
            </div>

            {/* Video Quality */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium flex items-center gap-2">
                <Video className="w-4 h-4" />
                Default Video Settings
              </h3>
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="default-quality" className="text-sm">
                    Default quality
                  </Label>
                  <Select defaultValue="4k">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1080p">1080p HD</SelectItem>
                      <SelectItem value="4k">4K Ultra HD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="default-ratio" className="text-sm">
                    Default aspect ratio
                  </Label>
                  <Select defaultValue="16:9">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="16:9">16:9 Landscape</SelectItem>
                      <SelectItem value="9:16">9:16 Portrait</SelectItem>
                      <SelectItem value="1:1">1:1 Square</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Privacy */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Privacy
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="analytics" className="text-sm">
                    Usage analytics
                  </Label>
                  <Switch id="analytics" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-delete" className="text-sm">
                    Auto-delete videos after 30 days
                  </Label>
                  <Switch id="auto-delete" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => setShowSettings(false)}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Profile Dialog */}
      <Dialog open={showProfile} onOpenChange={setShowProfile}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Profile
            </DialogTitle>
            <DialogDescription>Manage your account information and subscription.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Account Info */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm">
                  Email
                </Label>
                <Input id="email" type="email" defaultValue="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm">
                  Full Name
                </Label>
                <Input id="name" defaultValue="John Smith" />
              </div>
            </div>

            {/* Current Tier */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Current Plan</h3>
              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-emerald-600" />
                    <span className="font-medium text-emerald-900">Pro Plan</span>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                    Active
                  </Badge>
                </div>
                <p className="text-sm text-emerald-700 mb-3">Unlimited videos • 4K quality • Priority support</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-emerald-600">47 credits remaining</span>
                  <span className="text-emerald-600">Renews Dec 15, 2024</span>
                </div>
              </div>
            </div>

            {/* Upgrade */}
            <div className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700">
                <CreditCard className="w-4 h-4 mr-2" />
                Upgrade to Enterprise
              </Button>
              <p className="text-xs text-gray-500 text-center">Get unlimited credits and advanced features</p>
            </div>

            {/* Danger Zone */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-medium text-red-600">Danger Zone</h3>
              <Button
                variant="destructive"
                className="w-full bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
              <p className="text-xs text-gray-500 text-center">
                This action cannot be undone. All your data will be permanently deleted.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-light text-gray-900 mb-2">Create Video</h1>
          <p className="text-gray-600">Transform your Google Earth screenshot into a professional drone video</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                <span
                  className={`ml-2 text-sm ${currentStep >= step ? "text-emerald-600 font-medium" : "text-gray-500"}`}
                >
                  {step === 1 && "Get Screenshot"}
                  {step === 2 && "Upload & Convert"}
                  {step === 3 && "Download Video"}
                </span>
                {step < 3 && (
                  <div className={`w-16 h-0.5 ml-4 ${currentStep > step ? "bg-emerald-600" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Step 1: Google Earth Instructions */}
          {currentStep === 1 && (
            <>
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-emerald-600" />
                    Step 1: Get Your Screenshot
                  </CardTitle>
                  <CardDescription>Follow these steps to capture the perfect Google Earth view</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Open Google Earth */}
                  <div className="space-y-3">
                    <h3 className="font-medium flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      1. Open Google Earth
                    </h3>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => window.open("https://earth.google.com/web/", "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Launch Google Earth
                    </Button>
                  </div>

                  {/* Find Location */}
                  <div className="space-y-3">
                    <h3 className="font-medium flex items-center gap-2">
                      <MousePointer className="w-4 h-4" />
                      2. Find Your Location
                    </h3>
                    <p className="text-sm text-gray-600">
                      Search for your property address in the search bar at the top left
                    </p>
                  </div>

                  {/* Enable 3D View */}
                  <div className="space-y-3">
                    <h3 className="font-medium flex items-center gap-2">
                      <Monitor className="w-4 h-4" />
                      3. Enable 3D View
                    </h3>
                    <p className="text-sm text-gray-600">
                      Click the "3D" button in the bottom right corner to enable 3D buildings and terrain
                    </p>
                  </div>

                  {/* Find Right Angle */}
                  <div className="space-y-3">
                    <h3 className="font-medium flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      4. Find the Right Angle
                    </h3>
                    <p className="text-sm text-gray-600">
                      Tilt and rotate the view to show your property from an aerial perspective. Aim for a 45-60 degree
                      angle for best results.
                    </p>
                  </div>

                  {/* Take Screenshot */}
                  <div className="space-y-3">
                    <h3 className="font-medium">5. Take Screenshot</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p className="text-sm font-medium">Mac:</p>
                      <Badge variant="outline" className="text-xs">
                        Cmd + Shift + 4
                      </Badge>
                      <p className="text-sm font-medium mt-3">PC:</p>
                      <Badge variant="outline" className="text-xs">
                        Windows + Shift + S
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="h-fit">
                <CardHeader>
                  <CardTitle>Upload Your Screenshot</CardTitle>
                  <CardDescription>Once you have your Google Earth screenshot, upload it here</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* File Upload */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer block">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-lg font-medium text-gray-900 mb-2">Drop your screenshot here</p>
                      <p className="text-sm text-gray-600 mb-4">or click to browse files</p>
                      <Button variant="outline" type="button">
                        Choose File
                      </Button>
                    </label>
                  </div>

                  {/* File Requirements */}
                  <div className="text-xs text-gray-500 space-y-1">
                    <p>• Supported formats: JPG, PNG, WebP</p>
                    <p>• Maximum file size: 10MB</p>
                    <p>• Minimum resolution: 800x600px</p>
                  </div>

                  {/* Uploaded File Preview */}
                  {uploadedFile && (
                    <div className="bg-emerald-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                          <div>
                            <p className="font-medium text-emerald-900">{uploadedFile.name}</p>
                            <p className="text-sm text-emerald-600">
                              {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Upload Button */}
                  <Button
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                    disabled={!uploadedFile || isUploading}
                    onClick={handleUpload}
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      "Upload & Continue"
                    )}
                  </Button>
                </CardContent>
              </Card>
            </>
          )}

          {/* Step 2: Convert to Video */}
          {currentStep === 2 && (
            <>
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5 text-emerald-600" />
                    Step 2: Convert to Video
                  </CardTitle>
                  <CardDescription>Choose your video format and start rendering</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Uploaded Image Preview */}
                  {uploadedFile && (
                    <div className="space-y-3">
                      <h3 className="font-medium">Your Screenshot</h3>
                      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={URL.createObjectURL(uploadedFile) || "/placeholder.svg"}
                          alt="Uploaded screenshot"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* Aspect Ratio Selection */}
                  <div className="space-y-3">
                    <h3 className="font-medium">Select Video Format</h3>
                    <Select value={selectedRatio} onValueChange={setSelectedRatio}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose aspect ratio" />
                      </SelectTrigger>
                      <SelectContent>
                        {aspectRatios.map((ratio) => (
                          <SelectItem key={ratio.value} value={ratio.value}>
                            <div className="flex items-center space-x-3">
                              <ratio.icon className="w-4 h-4" />
                              <div>
                                <div className="font-medium">{ratio.label}</div>
                                <div className="text-xs text-gray-500">{ratio.description}</div>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Render Button */}
                  <Button
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                    disabled={!selectedRatio || isRendering}
                    onClick={handleRenderVideo}
                  >
                    {isRendering ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Rendering Video...
                      </>
                    ) : (
                      "Render Video"
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card className="h-fit">
                <CardHeader>
                  <CardTitle>Rendering Progress</CardTitle>
                  <CardDescription>Your video is being processed with AI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isRendering ? (
                    <>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Processing...</span>
                          <span>{renderProgress}%</span>
                        </div>
                        <Progress value={renderProgress} className="w-full" />
                      </div>

                      {/* Rendering Steps */}
                      <div className="space-y-3">
                        <div
                          className={`flex items-center space-x-3 ${renderProgress >= 20 ? "text-emerald-600" : "text-gray-400"}`}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Analyzing terrain</span>
                        </div>
                        <div
                          className={`flex items-center space-x-3 ${renderProgress >= 40 ? "text-emerald-600" : "text-gray-400"}`}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Generating 3D model</span>
                        </div>
                        <div
                          className={`flex items-center space-x-3 ${renderProgress >= 60 ? "text-emerald-600" : "text-gray-400"}`}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Creating camera path</span>
                        </div>
                        <div
                          className={`flex items-center space-x-3 ${renderProgress >= 80 ? "text-emerald-600" : "text-gray-400"}`}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Rendering frames</span>
                        </div>
                        <div
                          className={`flex items-center space-x-3 ${renderProgress >= 100 ? "text-emerald-600" : "text-gray-400"}`}
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Finalizing video</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Video className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>Select a format and click "Render Video" to start</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}

          {/* Step 3: Download Video */}
          {currentStep === 3 && renderedVideo && (
            <>
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    Step 3: Your Video is Ready!
                  </CardTitle>
                  <CardDescription>Your professional drone video has been generated</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Video Preview */}
                  <div className="space-y-3">
                    <h3 className="font-medium">Video Preview</h3>
                    <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <video className="w-full h-full object-cover" controls src={renderedVideo} />
                    </div>
                  </div>

                  {/* Video Details */}
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Format:</span>
                      <span className="font-medium">{selectedRatio} • MP4</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Quality:</span>
                      <span className="font-medium">4K (3840x2160)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">30 seconds</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">File Size:</span>
                      <span className="font-medium">~25 MB</span>
                    </div>
                  </div>

                  {/* Download Button */}
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <Download className="w-4 h-4 mr-2" />
                    Download Video
                  </Button>
                </CardContent>
              </Card>

              <Card className="h-fit">
                <CardHeader>
                  <CardTitle>What's Next?</CardTitle>
                  <CardDescription>Use your video to enhance your property listings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-medium">Usage Tips:</h3>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Add to your MLS listing for maximum impact</li>
                      <li>• Share on social media to attract more buyers</li>
                      <li>• Include in property brochures and presentations</li>
                      <li>• Use as a hero video on property websites</li>
                    </ul>
                  </div>

                  {/* Start Over Button */}
                  <Button variant="outline" className="w-full bg-transparent" onClick={resetProcess}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Create Another Video
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 mt-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-black rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-sm" />
              </div>
              <span className="font-light">GeoVista</span>
            </div>
            <nav className="flex space-x-8 text-sm text-gray-600">
              <Link href="#" className="hover:text-black transition-colors">
                Help
              </Link>
              <Link href="#" className="hover:text-black transition-colors">
                Support
              </Link>
              <Link href="#" className="hover:text-black transition-colors">
                Privacy
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
