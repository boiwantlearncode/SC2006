import { useRef, useEffect, useState } from "react";
import { SearchBox } from "@mapbox/search-js-react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

import PROPERTIES from '../lib/properties.json';
import BUS_STOPS from '../lib/bus_stops.json';
import CARPARKS from '../lib/carparks.json';
import CHILDCARE_SERVICES from '../lib/childcare_services_flattened.json';
import * as turf from '@turf/turf';
import type { Feature, FeatureCollection, Point } from "geojson";
import SearchFilter from "@/components/SearchFilter";

const accessToken = "pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ";
const initialCenter = {lng: 103.8198, lat: 1.3521}

// Function to create dynamic circle polygon for the center of the map
const createGeoJSONCircle = (center: [number, number], radiusInMetres: number, points = 64): FeatureCollection => {
  const coordinates: [number, number][] = [];
  const distanceX = (radiusInMetres / 1000) / (111.32 * Math.cos((center[1] * Math.PI) / 180)); // Adjust for latitude
  const distanceY = (radiusInMetres / 1000) / 110.574; // Adjust for longitude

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
  const [radiusInput, setRadiusInput] = useState(3000); // In metres
  const [busStopRadius, setBusStopRadius] = useState(800); // In metres
  const [carparkRadius, setCarparkRadius] = useState(1000); // In metres
  const [childcareRadius, setChildcareRadius] = useState(1000); // In metres
  const [busStopQuantity, setBusStopQuantity] = useState(5); 
  const [carparkQuantity, setCarparkQuantity] = useState(5); 
  const [childcareQuantity, setChildcareQuantity] = useState(5);
  const [centerPoint, setCentrePoint] = useState(turf.point([initialCenter.lng, initialCenter.lat]));
  
  // Filter options
  const [isBusStopsSelected, setIsBusStopsSelected] = useState(false);
  const [isCarparksSelected, setIsCarparksSelected] = useState(false);
  const [isChildcareSelected, setIsChildcareSelected] = useState(false);

  // Filtering of all markers (cities, bus stops) to be shown (that are within the specified radius)
  const nearbyProperties = PROPERTIES.filter(marker => 
    turf.distance(centerPoint, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= radiusInput
  );
  
  const nearbyBusStops = (center: Feature<Point>) => {
    if (!isBusStopsSelected) return [];
    return BUS_STOPS.filter(marker => 
      turf.distance(center.geometry.coordinates, turf.point([marker.Longitude, marker.Latitude]), { units: 'meters' }) <= radiusInput
    )
  };
  
  const nearbyCarparks = (center: Feature<Point>) => {
    if (!isCarparksSelected) return [];
    return CARPARKS.filter(marker => 
      turf.distance(center.geometry.coordinates, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= radiusInput
    )
  };

  const nearbyChildcare = (center: Feature<Point>) => {
    if (!isChildcareSelected) return [];
    return CHILDCARE_SERVICES.filter(marker => 
      turf.distance(center.geometry.coordinates, turf.point([marker.longitude, marker.latitude]), { units: 'meters' }) <= radiusInput
    )
  }

  const filteredProperties = nearbyProperties.filter(property => {
    const propertyPoint = turf.point([property.longitude, property.latitude]);

    const busStopsCount = BUS_STOPS.filter(busStop =>
        turf.distance(propertyPoint, turf.point([busStop.Longitude, busStop.Latitude]), { units: 'meters' }) <= busStopRadius
    ).length;

    const carparksCount = CARPARKS.filter(carpark =>
      turf.distance(propertyPoint, turf.point([carpark.longitude, carpark.latitude]), { units: 'meters' }) <= carparkRadius
    ).length;
    
    const childcareCount = CHILDCARE_SERVICES.filter(childcare =>
        turf.distance(propertyPoint, turf.point([childcare.longitude, childcare.latitude]), { units: 'meters' }) <= childcareRadius
    ).length;

    return busStopsCount >= busStopQuantity && childcareCount >= childcareQuantity && carparksCount >= carparkQuantity;
});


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
        id: 'nearby-properties',
        type: 'circle',
        source: 'property-map',
        paint: {
          'circle-radius': 10,
          'circle-color': '#ff5733', // Orange-red for cities
          'circle-stroke-width': 2,
          'circle-stroke-color': '#f7d7d0',
          'circle-opacity': 0.8
        },
        filter: ["==", "type", "property"] // ✅ Only show city markers
      });

      // (Conditional) Add the bus stops layer, this layer only added when checkbox is selected
      map.addLayer({
        id: "nearby-bus-stops",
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

      // (Conditional) Add the carparks layer, this layer only added when checkbox is selected
      map.addLayer({
        id: "nearby-carparks",
        type: "symbol",
        source: "property-map",
        layout: {
          "icon-image": "carpark-icon", // Dynamic icon assignment
          "icon-size": 0.5, // Adjust size
          "icon-anchor": "bottom",
          "text-field": ["get", "id"], // Show ID as label
          "text-offset": [0, 1.5],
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
          "icon-size": 0.5, // Adjust size
          "icon-anchor": "bottom",
          "text-field": "Childcare", // Show ID as label
          "text-offset": [0, 1.5],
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
          <h3>${properties.title}</h3>
          <p>${properties.address}</p>
          <p>Price: ${properties.price}</p>
          <p>Type: ${properties.property_type}</p>
          <p>Contact agent ${properties.agent}</p>
        `)
        .addTo(map);
    });
    
    map.on('click', 'nearby-bus-stops', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <h3><strong>Bus Stop</strong></h3>
          <h3>${properties.name}</h3>
          <h3>${properties.description}</h3>
          <h3>${properties.street_name}</h3>
        `)
        .addTo(map);
    });
    
    map.on('click', 'nearby-carparks', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
    
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <h3><strong>Carpark</strong></h3>
          <h3>${properties.id}</h3>
          <h3>${properties.address}</h3>
          <h3>${properties.carpark_type}</h3>
        `)
        .addTo(map);
    });

    map.on('click', 'nearby-childcare', (e) => {
      const coordinates = (e.features![0].geometry as any).coordinates.slice();
      const properties = e.features![0].properties as any;
  
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <h3><strong>Child Care Services</strong></h3>
          <h3>${properties.name}</h3>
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
        createGeoJSONCircle([center.lng, center.lat], radiusInput)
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
      map.loadImage("/childcare-marker-2.png", (error, image) => {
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
        createGeoJSONCircle([center.lng, center.lat], radiusInput).features[0],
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
            type: 'property'
          }
        }) as Feature),
        
        // nearbyBusStops
        ...Array.from(new Map(busStopsData.map(m => [`${m.Latitude},${m.Longitude}`, m])).values()).map(busStop => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [busStop.Longitude, busStop.Latitude] },
          properties: {
            name: `${busStop.BusStopCode}`,
            description: `${busStop.Description}`,
            street_name: `${busStop.RoadName}`,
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
            name: `${childcare.NAME}`,
            description: `${childcare.DESCRIPTION}`,
            street_name: `${childcare.ADDRESSSTREETNAME}`,
            icon: "bus-stop-icon",
            type: "childcare"
          }
        }) as Feature)
      ]
    }
    
    // const busStopsData = nearbyBusStops(centerPoint); 
    // const carparksData = nearbyCarparks(centerPoint); 
    // const childcareData = nearbyChildcare(centerPoint); 
    // const geojsonData: FeatureCollection = {
    //   type: 'FeatureCollection',
    //   features: [
    //     // Circle polygon
    //     createGeoJSONCircle([center.lng, center.lat], radiusInput).features[0],
  
    //     // nearbyProperties
    //     ...Array.from(new Map(nearbyProperties.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(property => ({
    //       type: 'Feature',
    //       geometry: { type: 'Point', coordinates: [property.longitude, property.latitude] },
    //       properties: {
    //         title: `${property.title}`,
    //         address: `${property.address}`,
    //         price: `${property.price}`,
    //         property_type: `${property.property_type}`,
    //         agent: `${property.agent}`,
    //         type: 'property'
    //       }
    //     }) as Feature),
  
    //     // nearbyBusStops
    //     ...Array.from(new Map(busStopsData.map(m => [`${m.Latitude},${m.Longitude}`, m])).values()).map(busStop => ({
    //       type: "Feature",
    //       geometry: { type: "Point", coordinates: [busStop.Longitude, busStop.Latitude] },
    //       properties: {
    //         name: `${busStop.BusStopCode}`,
    //         description: `${busStop.Description}`,
    //         street_name: `${busStop.RoadName}`,
    //         icon: "bus-stop-icon",
    //         type: "bus_stop"
    //       }
    //     }) as Feature),

    //     // nearbyCarparks
    //     ...Array.from(new Map(carparksData.map(m => [`${m.latitude},${m.longitude}`, m])).values()).map(carpark => ({
    //       type: "Feature",
    //       geometry: { type: "Point", coordinates: [carpark.longitude, carpark.latitude] },
    //       properties: {
    //         id: `${carpark.car_park_no}`,
    //         address: `${carpark.address}`,
    //         carpark_type: `${carpark.car_park_type}`,
    //         icon: "bus-stop-icon",
    //         type: "carpark"
    //       }
    //     }) as Feature),

    //     // nearbyChildcare
    //     ...Array.from(new Map(childcareData.map(m => [`${m.longitude},${m.latitude}`, m])).values()).map(childcare => ({
    //       type: "Feature",
    //       geometry: { type: "Point", coordinates: [childcare.longitude, childcare.latitude] },
    //       properties: {
    //         name: `${childcare.NAME}`,
    //         description: `${childcare.DESCRIPTION}`,
    //         street_name: `${childcare.ADDRESSSTREETNAME}`,
    //         icon: "bus-stop-icon",
    //         type: "childcare"
    //       }
    //     }) as Feature)

    //   ]
    // };
  
    const source = map.getSource('property-map') as mapboxgl.GeoJSONSource;
    if (source) {
      source.setData(geojsonDataTemp);
    }
  }, [radiusInput, nearbyProperties, isBusStopsSelected, isCarparksSelected, isChildcareSelected]); // ✅ Depend on `isBusStopsSelected`
  
  

  return (
    <div className="flex flex-col h-full w-full">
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
      <input type="number" name="radius" id="radius" placeholder="radius" value={radiusInput} onChange={(e) => setRadiusInput(Number(e.target.value) || 0)} className="text-white"  />
      {/* <SearchFilter></SearchFilter> */}

      <p className="text-white">Here are the properties that meet the criteria of having</p>
      <ul className="text-white">
        <li>{busStopQuantity} bus stops within {busStopRadius}m</li>
        <li>{carparkQuantity} carparks within {carparkRadius}m</li>
        <li>{childcareQuantity} childcare centres within {childcareRadius}m</li>
      </ul>
      <div id="map-container" ref={mapContainerRef} className="h-3/4 w-4xl border rounded-lg" />
    </div>
  );
}


