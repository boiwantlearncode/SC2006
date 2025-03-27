"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PropertyType } from "@/lib/types/PropertyType"
import PropertyController from "@/controllers/PropertyController";

export default function SavedListings() {
  const [savedProperties, setSavedProperties] = useState<PropertyType[]>([])

  // Change from localStorage to supabase saved listings
  useEffect(() => {
    (async () => {
      await PropertyController.loadSavedProperties();
      setSavedProperties(PropertyController.savedProperties);
    })();
  })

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
              <a href={property.link} target="_blank" key={index} className="p-3 border rounded-lg hover:bg-muted cursor-pointer no-underline text-inherit block">
                <div className="font-medium">{property.title}</div>
                <div className="text-sm text-muted-foreground">{property.price}</div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}

