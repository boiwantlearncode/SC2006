"use client"

import { useEffect, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MapPin, Bus, Car, Baby } from "lucide-react"
import MapWithGeocoder from "./MapWithGeocoder"

import { PropertyType } from '@/lib/types/PropertyType';
import { BusStopType } from '@/lib/types/BusStopType';
import { CarparkType } from '@/lib/types/CarparkType';
import { ChildcareType } from '@/lib/types/ChildcareType';

type SearchFilterProps = {
  properties: PropertyType[];
  busstops: BusStopType[];
  carparks: CarparkType[];
  childcarecentres: ChildcareType[];
}

export default function SearchFilter({ properties, busstops, carparks, childcarecentres }: SearchFilterProps) {
  // Filter criteria state and their default values
  const [propertyRadius, setPropertyRadius] = useState(2.5)
  const [busStopRadius, setBusStopRadius] = useState(0.5)
  const [carparkRadius, setCarparkRadius] = useState(0.5)
  const [childcareRadius, setChildcareRadius] = useState(1)
  
  // const [busStopQuantity, setBusStopQuantity] = useState(2)
  // const [carparkQuantity, setCarparkQuantity] = useState(1)
  // const [childcareQuantity, setchildcareQuantity] = useState(1)
  const [busStopQuantity, setBusStopQuantity] = useState<string>("1")
  const [carparkQuantity, setCarparkQuantity] = useState<string>("1")
  const [childcareQuantity, setChildcareQuantity] = useState<string>("1")

  const handleChange = (setValue: React.Dispatch<React.SetStateAction<string>>) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (val === "") {
        setValue("");
        return;
      }
  
      const num = Number(val);
      if (!isNaN(num) && num >= 0) {
        setValue(val);
      }
    }
  
  const handleBlur = (value: string, setValue: React.Dispatch<React.SetStateAction<string>>) => () => {
    if (value.trim() === "") {
      setValue("0");
    }
  }
  


  const [causeRerender, setCauseRerender] = useState(false)

  useEffect(() => {
    console.log(causeRerender)
  })

  return (
    <main className="container mx-auto py-6 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Property Finder</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Filter Properties</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="property-radius" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Property Search Radius
                  </Label>
                  <span className="text-sm font-medium">{propertyRadius} km</span>
                </div>
                <Slider
                  id="property-radius"
                  min={0.1}
                  max={5}
                  step={0.1}
                  value={[propertyRadius]}
                  onValueChange={(value) => setPropertyRadius(value[0])}
                />
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="font-medium">Bus Stops</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="bus-radius" className="flex items-center gap-2">
                      <Bus className="h-4 w-4" />
                      Radius
                    </Label>
                    <span className="text-sm font-medium">{busStopRadius} km</span>
                  </div>
                  <Slider
                    id="bus-radius"
                    min={0.1}
                    max={2}
                    step={0.1}
                    value={[busStopRadius]}
                    onValueChange={(value) => setBusStopRadius(value[0])}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bus-quantity">Minimum Quantity</Label>
                  <Input
                    id="bus-quantity"
                    type="number"
                    min={0}
                    value={busStopQuantity}
                    onChange={handleChange(setBusStopQuantity)}
                    onBlur={handleBlur(busStopQuantity, setBusStopQuantity)}
                  />
                  {/* <Input
                    id="bus-quantity"
                    type="number"
                    min={0}
                    value={busStopQuantity}
                    onChange={(e) => setBusStopQuantity(Number.parseInt(e.target.value) || 0)}
                  /> */}
                </div>
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="font-medium">Parking Lots</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="parking-radius" className="flex items-center gap-2">
                      <Car className="h-4 w-4" />
                      Radius
                    </Label>
                    <span className="text-sm font-medium">{carparkRadius} km</span>
                  </div>
                  <Slider
                    id="parking-radius"
                    min={0.1}
                    max={2}
                    step={0.1}
                    value={[carparkRadius]}
                    onValueChange={(value) => setCarparkRadius(value[0])}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parking-quantity">Minimum Quantity</Label>
                  <Input
                    id="parking-quantity"
                    type="number"
                    min={0}
                    value={carparkQuantity}
                    onChange={handleChange(setCarparkQuantity)}
                    onBlur={handleBlur(carparkQuantity, setCarparkQuantity)}
                  />
                  {/* <Input
                    id="parking-quantity"
                    type="number"
                    min={0}
                    value={carparkQuantity}
                    onChange={(e) => setCarparkQuantity(Number.parseInt(e.target.value) || 0)}
                  /> */}
                </div>
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="font-medium">Childcare Centers</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="childcare-radius" className="flex items-center gap-2">
                      <Baby className="h-4 w-4" />
                      Radius
                    </Label>
                    <span className="text-sm font-medium">{childcareRadius} km</span>
                  </div>
                  <Slider
                    id="childcare-radius"
                    min={0.1}
                    max={3}
                    step={0.1}
                    value={[childcareRadius]}
                    onValueChange={(value) => setChildcareRadius(value[0])}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="childcare-quantity">Minimum Quantity</Label>
                  <Input
                    id="childcare-quantity"
                    type="number"
                    min={0}
                    value={childcareQuantity}
                    onChange={handleChange(setChildcareQuantity)}
                    onBlur={handleBlur(childcareQuantity, setChildcareQuantity)}
                  />
                  {/* <Input
                    id="childcare-quantity"
                    type="number"
                    min={0}
                    value={childcareQuantity}
                    onChange={(e) => setchildcareQuantity(Number.parseInt(e.target.value) || 0)}
                  /> */}
                </div>
              </div>

              {/* <Button className="w-full" onClick={() => setCauseRerender(!causeRerender)}>
                Apply Filters
              </Button> */}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <MapWithGeocoder
            properties={properties}
            busstops={busstops}
            carparks={carparks}
            childcarecentres={childcarecentres}
            propertyRadius={propertyRadius}
            busStopRadius={busStopRadius}
            carparkRadius={carparkRadius}
            childcareRadius={childcareRadius}
            busStopQuantity={parseInt(busStopQuantity) || 0}
            carparkQuantity={parseInt(carparkQuantity) || 0}
            childcareQuantity={parseInt(childcareQuantity) || 0}
            causeRerender={!causeRerender}
          />
        </div>
      </div>
    </main>
  )
}

