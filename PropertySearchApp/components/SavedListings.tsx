"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PropertyType } from "@/lib/types/PropertyType"
import SavedPropertyController from "@/controllers/SavedPropertyController"

export default function SavedListings() {
  const [savedProperties, setSavedProperties] = useState<PropertyType[]>([])

  const loadProperties = async () => {
    await SavedPropertyController.loadSavedProperties()
    setSavedProperties([...SavedPropertyController.savedProperties])
  }

  useEffect(() => {
    loadProperties()
  }, [])

  const handleDelete = async (property: PropertyType) => {
    await SavedPropertyController.deleteProperty(property)
    await loadProperties()
  }

  return (
    <main className="container mx-auto py-6 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Saved Listings</h1>
      <Card>
        <CardHeader>
          <CardTitle>You have saved {savedProperties.length} properties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {savedProperties.map((property, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg hover:bg-muted cursor-pointer no-underline text-inherit block relative"
              >
                <a href={property.link} target="_blank" className="block">
                  <div className="font-medium">{property.title}</div>
                  <div className="text-sm text-muted-foreground">{property.price}</div>
                </a>
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-5 right-3 hover:-translate-y-1"
                  onClick={() => handleDelete(property)}
                >
                  Delete
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
