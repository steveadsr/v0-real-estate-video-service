"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Sparkles, X, Search, Check, Star, Zap } from 'lucide-react'
import Image from "next/image"

export function InteractiveDemo() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showPopup, setShowPopup] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const mapRef = useRef<HTMLIFrameElement>(null)
  const [currentLocation, setCurrentLocation] = useState("London, UK")
  const [mapSrc, setMapSrc] = useState("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d-0.1276!3d51.5074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzI2LjciTiAwwrAwNiczOS40Ilc!5e1!3m2!1sen!2suk!4v1234567890123")
  const [mapScreenshot, setMapScreenshot] = useState("/placeholder.svg?height=200&width=300&text=London+Satellite+View")

  // Location coordinates mapping for demo purposes with higher zoom for 3D buildings
  const locationCoords: { [key: string]: { lat: number, lng: number, zoom: number, screenshot: string } } = {
    "times square, nyc": { 
      lat: 40.7580, 
      lng: -73.9855, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Times+Square+NYC"
    },
    "eiffel tower, paris": { 
      lat: 48.8584, 
      lng: 2.2945, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Eiffel+Tower+Paris"
    },
    "sydney opera house": { 
      lat: -33.8568, 
      lng: 151.2153, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Sydney+Opera+House"
    },
    "big ben, london": { 
      lat: 51.5007, 
      lng: -0.1246, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Big+Ben+London"
    },
    "colosseum, rome": { 
      lat: 41.8902, 
      lng: 12.4922, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Colosseum+Rome"
    },
    "statue of liberty": { 
      lat: 40.6892, 
      lng: -74.0445, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Statue+of+Liberty"
    },
    "golden gate bridge": { 
      lat: 37.8199, 
      lng: -122.4783, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Golden+Gate+Bridge"
    },
    "burj khalifa, dubai": { 
      lat: 25.1972, 
      lng: 55.2744, 
      zoom: 18,
      screenshot: "/placeholder.svg?height=200&width=300&text=Burj+Khalifa+Dubai"
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    
    setIsSearching(true)
    
    // Simulate API call delay
    setTimeout(() => {
      const searchKey = searchQuery.toLowerCase()
      const coords = locationCoords[searchKey]
      
      if (coords) {
        // Update map with new coordinates - satellite view with no overlays, zoomed for 3D buildings
        const newMapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${1000/coords.zoom}!2d${coords.lng}!3d${coords.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e1!3m2!1sen!2suk!4v${Date.now()}`
        setMapSrc(newMapSrc)
        setCurrentLocation(searchQuery)
        setMapScreenshot(coords.screenshot)
      } else {
        // For other searches, just update the location name
        setCurrentLocation(searchQuery)
        setMapScreenshot(`/placeholder.svg?height=200&width=300&text=${encodeURIComponent(searchQuery)}`)
      }
      
      setIsSearching(false)
    }, 1000)
  }

  const handleGenerate = () => {
    setIsGenerating(true)
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false)
      setShowPopup(true)
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    // Auto-search when clicking suggestion
    setTimeout(() => {
      const coords = locationCoords[suggestion.toLowerCase()]
      if (coords) {
        const newMapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${1000/coords.zoom}!2d${coords.lng}!3d${coords.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e1!3m2!1sen!2suk!4v${Date.now()}`
        setMapSrc(newMapSrc)
        setCurrentLocation(suggestion)
        setMapScreenshot(coords.screenshot)
      }
    }, 100)
  }

  const handleClosePopup = () => {
    setShowPopup(false)
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClosePopup()
    }
  }

  return (
    <>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search any location worldwide..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-12 h-14 text-lg bg-white"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={!searchQuery.trim() || isSearching}
              variant="outline"
              className="h-14 px-6 border-gray-300"
            >
              {isSearching ? (
                <Search className="w-5 h-5 animate-pulse" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-sm text-gray-500">Try:</span>
            {["Times Square, NYC", "Eiffel Tower, Paris", "Sydney Opera House", "Big Ben, London"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Large Interactive Map - Clean Satellite View */}
        <div className="relative">
          <div className="aspect-[16/10] bg-gray-100 rounded-xl overflow-hidden shadow-2xl border">
            <iframe
              ref={mapRef}
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
            />
          </div>
          
          {/* Minimal Location Badge */}
          <div className="absolute top-6 left-6">
            <Badge className="bg-white/90 backdrop-blur text-black border shadow-lg">
              <MapPin className="w-3 h-3 mr-1" />
              {currentLocation}
            </Badge>
          </div>
        </div>

        {/* Generate Video Button - Directly Under Map */}
        <div className="max-w-2xl mx-auto text-center">
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating}
            size="lg"
            className="h-16 px-12 text-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg w-full"
          >
            {isGenerating ? (
              <>
                <Sparkles className="mr-3 h-5 w-5 animate-spin" />
                Generating Your Video...
              </>
            ) : (
              <>
                <Sparkles className="mr-3 h-5 w-5" />
                Generate Cinematic Video
              </>
            )}
          </Button>
          <p className="text-sm text-gray-500 mt-3">
            Free preview • No credit card required • 60-second delivery
          </p>
        </div>

        {/* Feature highlights */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            <h4 className="font-medium text-sm">Any Location</h4>
            <p className="text-xs text-gray-600">Search anywhere in the world</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-4 h-4 text-emerald-600" />
            </div>
            <h4 className="font-medium text-sm">AI Processing</h4>
            <p className="text-xs text-gray-600">60 seconds to cinematic video</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
              <Zap className="w-4 h-4 text-emerald-600" />
            </div>
            <h4 className="font-medium text-sm">Instant Delivery</h4>
            <p className="text-xs text-gray-600">Ready in under 60 seconds</p>
          </div>
        </div>
      </div>

      {/* Fixed Trial Offer Popup */}
      {showPopup && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
        >
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[500px] flex overflow-hidden">
            {/* Left Half - Content */}
            <div className="w-1/2 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-light mb-3 text-black">
                  You're seconds away from seeing your video!
                </h2>
                <p className="text-gray-600 mb-6">
                  Your cinematic drone video for <strong>{currentLocation}</strong> is being processed by our AI. 
                  Start your trial to unlock the full experience.
                </p>

                {/* Location Preview */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-gray-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-black text-sm">{currentLocation}</h3>
                      <p className="text-xs text-gray-600">Satellite view captured and ready</p>
                    </div>
                    <Image
                      src={mapScreenshot || "/placeholder.svg"}
                      alt={`${currentLocation} satellite view`}
                      width={60}
                      height={45}
                      className="rounded border flex-shrink-0"
                    />
                  </div>
                </div>
              </div>

              {/* Processing Status */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span>AI processing your maps location...</span>
              </div>
            </div>

            {/* Right Half - Trial Offer */}
            <div className="w-1/2 bg-gradient-to-br from-black to-gray-800 text-white p-6 flex flex-col justify-center relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClosePopup}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 text-white"
              >
                <X className="w-5 h-5" />
              </Button>
              
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium mb-4">
                  <Star className="w-3 h-3" />
                  Limited Time Offer
                </div>
                <h3 className="text-2xl font-light mb-2">Start Your Trial</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Get instant access to your video plus 7 days of credits
                </p>
                
                <div className="text-center mb-6">
                  <div className="text-4xl font-light mb-1">$0.99</div>
                  <div className="text-gray-300 text-xs">7-day trial, then $19/month</div>
                </div>

                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Instant access to your video</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Unlimited video generations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>4K resolution downloads</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Commercial usage rights</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Cancel anytime</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white h-10 text-sm font-medium shadow-lg">
                    Start $0.99 Trial
                  </Button>
                </div>

                <p className="text-xs text-gray-400 text-center mt-3">
                  No commitment • Cancel anytime
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
