"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PropertyType } from "@/lib/types/PropertyType"

export default function Saved() {
  const [savedProperties, setSavedProperties] = useState<PropertyType[]>([])

  useEffect(() => {
    if (localStorage.getItem("savedListings")) {
      setSavedProperties(Object.values(JSON.parse(localStorage.getItem("savedListings") as string)))
    }
  }, [])

  return (
    <main className="container mx-auto py-6 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Saved Listings</h1>
      <Card>
        <CardHeader>
          <CardTitle>You have saved {savedProperties.length} properties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {savedProperties && savedProperties.map((property, index) => (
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

