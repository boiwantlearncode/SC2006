import { useRef, useEffect, useState, MouseEvent } from "react";
import { SearchBox } from "@mapbox/search-js-react";
import mapboxgl, { LngLatLike } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

// import PROPERTIES from '../lib/properties.json';
// import busstops from '../lib/bus_stops.json';
// import carparks from '../lib/carparks.json';
// import childcarecentres from '../lib/childcare_services_flattened.json';

import * as turf from '@turf/turf';
import type { Feature, FeatureCollection, Point } from "geojson";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner";
import { Button } from "@/components/ui/button"
import { Bookmark } from "lucide-react"

import { PropertyType } from "@/lib/types/PropertyType";
import { BusStopType } from "@/lib/types/BusStopType";
import { CarparkType } from "@/lib/types/CarparkType";
import { ChildcareType } from "@/lib/types/ChildcareType";
import SavedPropertyController from "@/controllers/SavedPropertyController";


const accessToken = "pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ";
const initialCenter = {lng: 103.4198, lat: 1.3421}


// Function to create dynamic circle polygon for the center of the map
// This is a view function
function createGeoJSONCircle(center: [number, number], radiusInKm: number, points = 64): FeatureCollection {
  const coordinates: [number, number][] = [];
  const distanceX = radiusInKm / (111.32 * Math.cos((center[1] * Math.PI) / 180)); // Adjust for latitude
  const distanceY = radiusInKm / 110.574; // Adjust for longitude

  for (let i = 0; i < points; i++) {
    const angle = (i * 360) / points;
    const x = center[0] + distanceX * Math.cos((angle * Math.PI) / 180);
    const y = center[1] + distanceY * Math.sin((angle * Math.PI) / 180);
    coordinates.push([x, y]);
  }
  coordinates.push(coordinates[0]); // Close the polygon

  return {
    type: "FeatureCollection",
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'Polygon',
          coordinates: [coordinates] // Single feature: polygon
        },
        properties: { type: "circle" } // Ensure it's tagged as a circle
      }
    ]
  };
};

// This is a view function (should we use this to or just separate for each facility?)
// function nearbyLocations(center: Feature<Point>, locations: LocationType[], isSelected: boolean, radiusInKm: number) {
//   if (!isSelected) return [];
//   return locations.filter(marker =>
//     turf.distance(
//       center.geometry.coordinates,
//       turf.point([marker.longitude, marker.latitude]),
//       { units: 'meters' }
//     ) <= radiusInKm * 1000
//   );
// };


type MapWithGeocoderProps = {
  properties: PropertyType[];
  busstops: BusStopType[];
  carparks: CarparkType[];
  childcarecentres: ChildcareType[];
  propertyRadius: number;
  busStopRadius: number;
  carparkRadius: number;
  childcareRadius: number;
  busStopQuantity: number;
  carparkQuantity: number;
  childcareQuantity: number;
  causeRerender: boolean;
}

export default function MapWithGeocoder({
  properties,
  busstops,
  carparks,
  childcarecentres,
  propertyRadius,
  busStopRadius,
  carparkRadius,
  childcareRadius,
  busStopQuantity,
  carparkQuantity,
  childcareQuantity,
  causeRerender
}: MapWithGeocoderProps) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [centerPoint, setCentrePoint] = useState(turf.point([initialCenter.lng, initialCenter.lat]));
  
  // Filter options
  // [TODO] Toggleable button in the map itself
  const [isBusStopsSelected, setIsBusStopsSelected] = useState(true);
  const [isCarparksSelected, setIsCarparksSelected] = useState(true);
  const [isChildcareSelected, setIsChildcareSelected] = useState(true);

  // Filtering of all markers (cities, bus stops) to be shown (that are within the specified radius)
  const nearbyProperties = properties.filter(marker => 
    turf.distance(centerPoint, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= propertyRadius * 1000
  );
  
  const nearbyBusStops = (center: Feature<Point>) => {
    if (!isBusStopsSelected) return [];
    return busstops.filter(marker => 
      turf.distance(center.geometry.coordinates, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= propertyRadius * 1000
    )
  };
  
  const nearbyCarparks = (center: Feature<Point>) => {
    if (!isCarparksSelected) return [];
    return carparks.filter(marker => 
      turf.distance(center.geometry.coordinates, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= propertyRadius * 1000
    )
  };

  const nearbyChildcare = (center: Feature<Point>) => {
    if (!isChildcareSelected) return [];
    return childcarecentres.filter(marker => 
      turf.distance(center.geometry.coordinates, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= propertyRadius * 1000
    )
  }

  const filteredProperties = nearbyProperties.filter(property => {
    const propertyPoint = turf.point([property.longitude, property.latitude]);

    const busStopsCount = busstops.filter(busStop =>
        turf.distance(propertyPoint, turf.point([busStop.longitude, busStop.latitude]), { units: 'meters' }) <= busStopRadius * 1000
    ).length;

    const carparksCount = carparks.filter(carpark =>
      turf.distance(propertyPoint, turf.point([carpark.longitude, carpark.latitude]), { units: 'meters' }) <= carparkRadius * 1000
    ).length;
    
    const childcareCount = childcarecentres.filter(childcare =>
        turf.distance(propertyPoint, turf.point([childcare.longitude, childcare.latitude]), { units: 'meters' }) <= childcareRadius * 1000
    ).length;

    return busStopsCount >= busStopQuantity && childcareCount >= childcareQuantity && carparksCount >= carparkQuantity;
  });

  const gotoProperty = (property: PropertyType) => {
    if (mapInstanceRef.current) {
      const coordinates: LngLatLike = [property.longitude, property.latitude];

      // Close any existing popup
      const existingPopups = document.getElementsByClassName("mapboxgl-popup");
      while (existingPopups.length > 0) {
        existingPopups[0].remove();
      }

      mapInstanceRef.current.flyTo({
        center: coordinates,
      });

      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <div style='color: black'>
            <h3><strong>${property.title}</strong></h3>
            <p>${property.address}</p>
            <p>Price: ${property.price}</p>
            <p>Type: ${property.property_type}</p>
            <p>Contact agent 
              <a href="${property.link}" target="_blank" style="color: blue; text-decoration: underline">
                ${property.agent}
              </a>
            </p>
          </div>
        `)
        .addTo(mapInstanceRef.current);
    }
  };

  // This is a view function
  const onClickSave = async (e: React.MouseEvent<HTMLButtonElement>, property: PropertyType) => {
    e.stopPropagation();

    try {
      const result = await SavedPropertyController.saveProperty(property);

      if (result) {
        toast("Property has been saved to your shortlist.");
      } else {
        toast("Property has already been saved.");
      }
      
    } catch (error) {
      // Unexpected error not by Supabase itself. Supabase error is due to duplicate saves
      toast("Failed to save property. Please try again.");
    }
  }

  if (mapInstanceRef.current) {
    const map = mapInstanceRef.current;
    const center = map.getCenter();

    if (!map.getSource('property-map')) {
      map.addSource('property-map', {
        type: 'geojson',
        data: createGeoJSONCircle([center.lng, center.lat], propertyRadius) as FeatureCollection // In km radius
      });

      // Add initial center radius source layer
      map.addLayer({
        id: 'radius-circle',
        type: 'fill',
        source: 'property-map',
        layout: {},
        paint: {
          'fill-color': '#007bff', // Blue color
          'fill-opacity': 0.1 // Make it semi-transparent
        }
      });

      // Add the circle layer (for points)
      map.addLayer({
        id: 'nearby-properties',
        type: 'circle',
        source: 'property-map',
        paint: {
          'circle-radius': 8,
          'circle-color': '#ff5733', // Orange-red for cities
          'circle-stroke-width': 2,
          'circle-stroke-color': '#f7d7d0',
          'circle-opacity': 0.8,
        },
        // layout: {
        //   "text-field": ["get", "property_type"],
        //   "text-offset": [0, 1.5],
        //   "text-size": 10
        // },
        filter: ["==", "type", "property"] // ✅ Only show city markers
      });

      // (Conditional) Add the bus stops layer, this layer only added when checkbox is selected
      map.addLayer({
        id: "nearby-bus-stops",
        type: "symbol",
        source: "property-map",
        layout: {
          "icon-image": "bus-stop-icon", // Use custom SVG
          "icon-size": 0.4, // Adjust icon size
          "icon-anchor": "bottom", // Adjust position
          "text-field": ["get", "name"], // Show bus stop name
          "text-offset": [0, 1.2],
          "text-size": 10
        },
        paint: {
          "text-color": "#ffffff"
        },
        filter: ["==", "type", "bus_stop"] // ✅ Only show bus stops
      });

      // (Conditional) Add the carparks layer, this layer only added when checkbox is selected
      map.addLayer({
        id: "nearby-carparks",
        type: "symbol",
        source: "property-map",
        layout: {
          "icon-image": "carpark-icon", // Dynamic icon assignment
          "icon-size": 0.4, // Adjust size
          "icon-anchor": "bottom",
          "text-field": ["get", "id"], // Show ID as label
          "text-offset": [0, 1.2],
          "text-size": 10
        },
        paint: {
          "text-color": "#ffffff"
        },
        filter: ["==", "type", "carpark"] // ✅ Only show carparks
      });


      // (Conditional) Add the childcare services layer, this layer only added when checkbox is selected
      map.addLayer({
        id: "nearby-childcare",
        type: "symbol",
        source: "property-map",
        layout: {
          "icon-image": "childcare-icon", // Dynamic icon assignment
          "icon-size": 0.4, // Adjust size
          "icon-anchor": "bottom",
          "text-field": "Childcare", // Show ID as label
          "text-offset": [0, 1.2],
          "text-size": 10
        },
        paint: {
          "text-color": "#ffffff"
        },
        filter: ["==", "type", "childcare"] // ✅ Only show childcare
      });
    }

    // Click event to show a popup
    map.on('click', 'nearby-properties', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <div style='color: black'>
            <h3><strong>${properties.title}</strong></h3>
            <p>${properties.address}</p>
            <p>S$ ${Number(properties.price).toLocaleString()}</p>
            <p>${properties.property_type}</p>
            <p>Contact agent 
              <a href="${properties.link}" target="_blank" style="color: blue; text-decoration: underline">
                ${properties.agent}
              </a>
            </p>
          </div>
        `)
        .addTo(map);
    });
    
    map.on('click', 'nearby-bus-stops', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <div style='color: black'>
            <h3><strong>Bus Stop</strong></h3>
            <h3>${properties.name}</h3>
            <h3>${properties.description}</h3>
            <h3>${properties.street_name}</h3>
          </div>
        `)
        .addTo(map);
    });
    
    map.on('click', 'nearby-carparks', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <div style='color: black'>
            <h3><strong>Carpark</strong></h3>
            <h3>${properties.id}</h3>
            <h3>${properties.address}</h3>
            <h3>${properties.carpark_type}</h3>
          </div>
        `)
        .addTo(map);
    });

    map.on('click', 'nearby-childcare', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
  
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <div style='color: black'>
            <h3><strong>Child Care Services</strong></h3>
            <h3>${properties.name}</h3>
            <h3>${properties.street_name}</h3>
            <h3>${properties.postal_code}</h3>
          </div>
        `)
        .addTo(map);
    });
  }

  // On any changes, ensure the map resizes accordingly (in response to sidebar changes)
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.resize(); 
  });
  
  
  
  useEffect(() => {
    if (!mapContainerRef.current || !mapInstanceRef) return;

    mapboxgl.accessToken = accessToken;
    mapInstanceRef.current = new mapboxgl.Map({
      container: mapContainerRef.current, // container ID
      center: [initialCenter.lng, initialCenter.lat], // starting position [lng, lat]
      zoom: 11, // starting zoom
      style: "mapbox://styles/mapbox/dark-v9",
      maxBounds: [
        [103.57, 1.15], // Southwest corner
        [104.10, 1.50]  // Northeast corner
      ] // Bounds for Singapore
    });

    
    mapInstanceRef.current.addControl(new mapboxgl.FullscreenControl());
    mapInstanceRef.current.addControl(new mapboxgl.GeolocateControl());
    mapInstanceRef.current.addControl(new mapboxgl.NavigationControl());
    mapInstanceRef.current.addControl(new mapboxgl.ScaleControl());

    mapInstanceRef.current.on("load", () => {
      setMapLoaded(true);
    });

    // Event listener #1: When the camera moves
    mapInstanceRef.current.on("moveend", () => {
      if (!mapInstanceRef.current) return;

      const center = mapInstanceRef.current.getCenter();
      (mapInstanceRef.current.getSource('property-map') as mapboxgl.GeoJSONSource).setData(
        createGeoJSONCircle([center.lng, center.lat], propertyRadius)
      );
      setCentrePoint(turf.point([center.lng, center.lat]));
  
    });
  
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;
  
    const map = mapInstanceRef.current;
    const center = map.getCenter();
  
    // Load custom bus stop icon
    if (!map.hasImage("bus-stop-icon")) {
      map.loadImage("/bus-stop-marker.png", (error, image) => {
        if (error || !image) return;
        map.addImage("bus-stop-icon", image);
      });
    }
    // Load custom parking icon
    if (!map.hasImage("carpark-icon")) {
      map.loadImage("/parking-marker.png", (error, image) => {
        if (error || !image) return;
        map.addImage("carpark-icon", image);
      });
    }
    // Load custom childcare icon
    if (!map.hasImage("childcare-icon")) {
      map.loadImage("/childcare-marker.png", (error, image) => {
        if (error || !image) return;
        map.addImage("childcare-icon", image);
      });
    }
  
    // ✅ Call function to get the array
    const busStopsData = nearbyBusStops(centerPoint); 
    const carparksData = nearbyCarparks(centerPoint); 
    const childcareData = nearbyChildcare(centerPoint); 
    
    const geojsonDataTemp: FeatureCollection = {
      type: 'FeatureCollection',
      features: [
        createGeoJSONCircle([center.lng, center.lat], propertyRadius).features[0],
        // filteredProperties
        ...Array.from(new Map(filteredProperties.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(property => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [property.longitude, property.latitude] },
          properties: {
            title: `${property.title}`,
            address: `${property.address}`,
            price: `${property.price}`,
            property_type: `${property.property_type}`,
            agent: `${property.agent}`,
            link: `${property.link}`,
            type: 'property'
          }
        }) as Feature),
        
        // nearbyBusStops
        ...Array.from(new Map(busStopsData.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(busStop => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [busStop.longitude, busStop.latitude] },
          properties: {
            name: `${busStop.bus_stop_code}`,
            description: `${busStop.description}`,
            street_name: `${busStop.road_name}`,
            icon: "bus-stop-icon",
            type: "bus_stop"
          }
        }) as Feature),

        // nearbyCarparks
        ...Array.from(new Map(carparksData.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(carpark => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [carpark.longitude, carpark.latitude] },
          properties: {
            id: `${carpark.car_park_no}`,
            address: `${carpark.address}`,
            carpark_type: `${carpark.car_park_type}`,
            icon: "bus-stop-icon",
            type: "carpark"
          }
        }) as Feature),

        // nearbyChildcare
        ...Array.from(new Map(childcareData.map(m => [`${m.longitude},${m.latitude}`, m])).values()).map(childcare => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [childcare.longitude, childcare.latitude] },
          properties: {
            name: `${childcare.name}`,
            street_name: `${childcare.addressstreetname}`,
            postal_code: `${childcare.addresspostalcode}`,
            icon: "bus-stop-icon",
            type: "childcare"
          }
        }) as Feature)
      ]
    }
  
    const source = map.getSource('property-map') as mapboxgl.GeoJSONSource;
    if (source) {
      source.setData(geojsonDataTemp);
    }
  }, [causeRerender, nearbyProperties]); // Depend on `isBusStopsSelected`
  

  return (
    <div className="flex flex-col h-full w-full gap-4">
      <Toaster />
      {/* @ts-ignore */}
      <SearchBox
        accessToken={accessToken}
        map={mapInstanceRef.current || undefined}
        mapboxgl={mapboxgl}
        value={inputValue}
        onChange={(d) => {
          setInputValue(d);
        }}
        options={{
          country: "SG",
        }}
        marker
      />
      <div className="flex">
        <div id="map-container" ref={mapContainerRef} className="h-96 w-4xl border rounded-lg" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Results</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            {filteredProperties.length} properties match your criteria
          </p>
          <div className="space-y-4">
            {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="p-3 border rounded-lg hover:bg-muted cursor-pointer flex justify-between items-center"
              onClick={() => gotoProperty(property)}
            >
              <div>
                <div className="font-medium">{property.title}</div>
                <div className="text-sm text-muted-foreground">{property.price}</div>
              </div>
              <Button
                variant="outline"
                size="icon"
                // onClick={(e) => saveProperty(e, property)}
                onClick={(e) => onClickSave(e, property)}
                className="h-8 w-8"
                aria-label="Save property"
              >
                <Bookmark className="h-4 w-4" />
              </Button>
            </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


