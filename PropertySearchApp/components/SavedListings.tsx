"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MapPin, Bus, Car, Baby } from "lucide-react"

// // Dynamically import the Map component to avoid SSR issues with Leaflet
// const PropertyMap = dynamic(() => import("@/components/property-map"), {
//   ssr: false,
//   loading: () => <div className="w-full h-[600px] bg-muted flex items-center justify-center">Loading Map...</div>,
// })

export default function Saved() {

  // Filtered properties state
  // const [filteredProperties, setFilteredProperties] = useState<{ id: number; name: string; lat: number; lng: number; price: string }[]>([])
  const filteredProperties = [
    {
      title: "Hello",
      price: "S$ 102 102"
    },
    {
      title: "Luxury Condo",
      price: "S$ 1,200,000"
    },
    {
      title: "Cozy Apartment",
      price: "S$ 850,000"
    },
    {
      title: "Spacious Bungalow",
      price: "S$ 2,500,000"
    },
    {
      title: "Modern Studio",
      price: "S$ 600,000"
    },
    {
      title: "Beachfront Villa",
      price: "S$ 3,800,000"
    }
  ]

  return (
    <main className="container mx-auto py-6 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Saved Listings</h1>
      <Card>
        <CardHeader>
          <CardTitle>You have saved {filteredProperties.length} properties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredProperties.map((property, index) => (
              <div key={index} className="p-3 border rounded-lg hover:bg-muted cursor-pointer">
                <div className="font-medium">{property.title}</div>
                <div className="text-sm text-muted-foreground">{property.price}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}

