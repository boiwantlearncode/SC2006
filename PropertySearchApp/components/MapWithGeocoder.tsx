import { useRef, useEffect, useState } from "react";
import { SearchBox } from "@mapbox/search-js-react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

import CITIES from '../lib/cities.json';
import * as turf from '@turf/turf';
import type { Feature, FeatureCollection } from "geojson";

const accessToken = "pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ";
const initialCenter = {lng: -74.5, lat: 40}

// Function to create a circle polygon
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


  const nearbyMarkers = CITIES.filter(marker => {
      const markerPoint = turf.point([marker.longitude, marker.latitude]);
      const distance = turf.distance(centerPoint, markerPoint, { units: 'meters' });
      return distance <= radiusInput * 1000;
  });

  console.log('Nearby markers:', nearbyMarkers);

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

      // Add the circle layer (for points)
      map.addLayer({
        id: 'nearby-markers',
        type: 'circle',
        source: 'property-map',
        paint: {
          'circle-radius': 12, // Adjust size
          'circle-color': '#ff5733', // Change color
          'circle-stroke-width': 2,
          'circle-stroke-color': '#f7d7d0',
          'circle-opacity': 0.8
        },
        filter: ["==", "type", "marker"] // ✅ Only show markers, not the circle perimeter points
      });
    }

    // Click event to show a popup
    map.on('click', 'nearby-markers', (e) => {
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

    mapInstanceRef.current.on("moveend", () => {
      if (!mapInstanceRef.current) return;

      const center = mapInstanceRef.current.getCenter();
      (mapInstanceRef.current.getSource('property-map') as mapboxgl.GeoJSONSource).setData(
        createGeoJSONCircle([center.lng, center.lat], radiusInput)
      );
      setCentrePoint(turf.point([center.lng, center.lat]));
  
    });
  
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;
  
    const map = mapInstanceRef.current;
    const center = map.getCenter();
  
    const geojsonData: FeatureCollection = {
      type: 'FeatureCollection',
      features: [
        // Only one circle polygon
        createGeoJSONCircle([center.lng, center.lat], radiusInput).features[0],
  
        // Add filtered unique markers
        ...Array.from(new Map(nearbyMarkers.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(city => ({
          type: 'Feature' as const,
          geometry: {
            type: 'Point',
            coordinates: [city.longitude, city.latitude]
          },
          properties: {
            name: `${city.city}, ${city.state}`,
            population: city.population,
            image: city.image,
            type: 'marker' // Helps filtering
          }
        }) as Feature)
      ]
    };
  
    const source = map.getSource('property-map') as mapboxgl.GeoJSONSource;
    if (source) {
      source.setData(geojsonData);
    }
  }, [radiusInput, nearbyMarkers]);
  
  

  // useEffect(() => {
  //   if (!mapInstanceRef.current) return;
  
  //   const center = mapInstanceRef.current.getCenter();
  //   const source = mapInstanceRef.current.getSource('property-map') as mapboxgl.GeoJSONSource;
    
  //   if (source) {
  //     source.setData(createGeoJSONCircle([center.lng, center.lat], radiusInput));
  //   }
  // }, [radiusInput]); // Runs whenever radiusInput changes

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


