import { useRef, useEffect, useState } from "react";
import { SearchBox } from "@mapbox/search-js-react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

import CITIES from '../lib/cities.json';
import BUS_STOPS from '../lib/bus_stops.json';
import * as turf from '@turf/turf';
import type { Feature, FeatureCollection } from "geojson";

const accessToken = "pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ";
const initialCenter = {lng: -74.5, lat: 40}

// Function to create dynamic circle polygon for the center of the map
const createGeoJSONCircle = (center: [number, number], radiusInKm: number, points = 64): FeatureCollection => {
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


export default function MapWithGeocoder() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [radiusInput, setRadiusInput] = useState(100); // In kilometres
  const [centerPoint, setCentrePoint] = useState(turf.point([initialCenter.lng, initialCenter.lat]));
  const [isBusStopsSelected, setIsBusStopsSelected] = useState(true);


  // Filtering of all markers (cities, bus stops) to be shown (that are within the specified radius)
  const nearbyCities = CITIES.filter(marker => 
    turf.distance(centerPoint, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= radiusInput * 1000
  );
  
  const nearbyBusStops = () => {
    if (!isBusStopsSelected) return [];
    return BUS_STOPS.filter(marker => 
      turf.distance(centerPoint, turf.point([marker.Longitude, marker.Latitude]), { units: 'meters' }) <= radiusInput * 1000
    )
  };
  

  // const nearbyMarkers = CITIES.filter(marker => {
  //     const markerPoint = turf.point([marker.longitude, marker.latitude]);
  //     const distance = turf.distance(centerPoint, markerPoint, { units: 'meters' });
  //     return distance <= radiusInput * 1000;
  // });

  // console.log('Nearby markers:', nearbyMarkers);

  if (mapInstanceRef.current) {
    const map = mapInstanceRef.current;
    const center = map.getCenter();

    if (!map.getSource('property-map')) {
      map.addSource('property-map', {
        type: 'geojson',
        data: createGeoJSONCircle([center.lng, center.lat], radiusInput) as FeatureCollection // In km radius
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

      // (Dummy data) Add the circle layer (for points)
      map.addLayer({
        id: 'nearby-cities',
        type: 'circle',
        source: 'property-map',
        paint: {
          'circle-radius': 10,
          'circle-color': '#ff5733', // Orange-red for cities
          'circle-stroke-width': 2,
          'circle-stroke-color': '#f7d7d0',
          'circle-opacity': 0.8
        },
        filter: ["==", "type", "city"] // ✅ Only show city markers
      });

      // (Conditional) Add the bus stops layer, this layer only added when checkbox is selected
      map.addLayer({
        id: "nearby-busstops",
        type: "symbol",
        source: "property-map",
        layout: {
          "icon-image": "bus-stop-icon", // Use custom SVG
          "icon-size": 0.5, // Adjust icon size
          "icon-anchor": "bottom", // Adjust position
          "text-field": ["get", "name"], // Show bus stop name
          "text-offset": [0, 1.5],
          "text-size": 10
        },
        paint: {
          "text-color": "#ffffff"
        },
        filter: ["==", "type", "bus_stop"] // ✅ Only show bus stops
      });
    }

    // Click event to show a popup
    map.on('click', 'nearby-cities', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <h3>${properties.name}</h3>
          <p>Population: ${properties.population}</p>
          <img src="${properties.image}" width="200" alt="${properties.name}">
        `)
        .addTo(map);
    });
    
    map.on('click', 'nearby-busstops', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <h3>${properties.name}</h3>
          <h3>${properties.description}</h3>
          <h3>${properties.street_name}</h3>
        `)
        .addTo(map);
    });
    
  }
  
  
  useEffect(() => {
    if (!mapContainerRef.current || !mapInstanceRef) return;

    mapboxgl.accessToken = accessToken;
    mapInstanceRef.current = new mapboxgl.Map({
      container: mapContainerRef.current, // container ID
      center: [initialCenter.lng, initialCenter.lat], // starting position [lng, lat]
      zoom: 9, // starting zoom
      style: "mapbox://styles/mapbox/dark-v9"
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
        createGeoJSONCircle([center.lng, center.lat], radiusInput)
      );
      setCentrePoint(turf.point([center.lng, center.lat]));
  
    });
  
  }, []);

  // Event listener #2: When the radius input changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
  
    const map = mapInstanceRef.current;
    const center = map.getCenter();
  
    // Load custom bus stop icon
    if (!map.hasImage("bus-stop-icon")) {
      map.loadImage("/bus-stop-marker-5.png", (error, image) => {
        if (error || !image) return;
        map.addImage("bus-stop-icon", image);
      });
    }
  
    // ✅ Call function to get the array
    const busStopsData = nearbyBusStops(); 
  
    const geojsonData: FeatureCollection = {
      type: 'FeatureCollection',
      features: [
        // Circle polygon
        createGeoJSONCircle([center.lng, center.lat], radiusInput).features[0],
  
        // Unique city markers
        ...Array.from(new Map(nearbyCities.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(city => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [city.longitude, city.latitude] },
          properties: {
            name: `${city.city}, ${city.state}`,
            population: city.population,
            image: city.image,
            type: 'city'
          }
        }) as Feature),
  
        // ✅ Now correctly using the function result as an array
        ...Array.from(new Map(busStopsData.map(m => [`${m.Latitude},${m.Longitude}`, m])).values()).map(busStop => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [busStop.Longitude, busStop.Latitude] },
          properties: {
            name: `Bus Stop: ${busStop.BusStopCode}`,
            description: `Description: ${busStop.Description}`,
            street_name: `Street: ${busStop.RoadName}`,
            icon: "bus-stop-icon",
            type: "bus_stop"
          }
        }) as Feature)
      ]
    };
  
    const source = map.getSource('property-map') as mapboxgl.GeoJSONSource;
    if (source) {
      source.setData(geojsonData);
    }
  }, [radiusInput, nearbyCities, isBusStopsSelected]); // ✅ Depend on `isBusStopsSelected`
  
  

  return (
    <>
      {/* @ts-ignore */}
      <SearchBox
        accessToken={accessToken}
        map={mapInstanceRef.current || undefined}
        mapboxgl={mapboxgl}
        value={inputValue}
        onChange={(d) => {
          setInputValue(d);
        }}
        marker
      />
      <input type="number" name="radius" id="radius" placeholder="radius" value={radiusInput}   onChange={(e) => setRadiusInput(Number(e.target.value) || 0)} className="text-white"  />
      <div id="map-container" ref={mapContainerRef} className="h-full w-full border rounded-lg" />
    </>
  );
}


