'use client';

import React, { useEffect, useMemo, useState } from "react";
import MainTemplate from '@/components/MainTemplate';
import { Input } from '@mantine/core';
// Using Mapbox
import Map, {
  Marker,
  Popup,
  NavigationControl,
  FullscreenControl,
  ScaleControl,
  GeolocateControl,
  Source,
  Layer
} from 'react-map-gl/mapbox';
import type {CircleLayerSpecification} from 'react-map-gl/mapbox';
import type {FeatureCollection} from 'geojson';
import 'mapbox-gl/dist/mapbox-gl.css';
import CITIES from '../lib/cities.json';
import Pin from "@/components/Pin";

import { SearchBox } from '@mapbox/search-js-react';

// const geojson: FeatureCollection = {
//   type: 'FeatureCollection',
//   features: [
//     {
//       type: 'Feature', 
//       geometry: {
//         type: 'Point', 
//         coordinates: [-122.4, 37.8]
//       },
//       properties: 
//     }
//   ]
// };

const layerStyle: CircleLayerSpecification = {
  id: 'point',
  type: 'circle',
  source: 'property',
  paint: {
    'circle-radius': 10,
    'circle-color': '#007cbf'
  }
};


export default function HomePage() {
  // Need to get recommended properties from PropertyController
  // const [location, setLocation] = useState('')
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce effect: Update debouncedQuery 1 second after typing stops
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 1000);

    return () => clearTimeout(handler); // Cleanup previous timeout if user keeps typing
  }, [query]);

  // Fetch data when debouncedQuery updates
  useEffect(() => {
    if (!debouncedQuery) return;

    const fetchGeocode = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/geocode?q=${encodeURIComponent(debouncedQuery)}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch data");
        }

        console.log(data)
        setResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchGeocode();
  }, [debouncedQuery]); // Only runs when debouncedQuery updates

  const [popupInfo, setPopupInfo] = useState<null | typeof CITIES[0]>(null);
  const [viewState, setViewState] = React.useState({
    longitude: -100,
    latitude: 40,
    zoom: 3.5,
    bearing: 0,
    pitch: 0
  });

  const pins = useMemo(
    () =>
      CITIES.map((city, index) => (
        <Marker
          key={`marker-${index}`}
          longitude={city.longitude}
          latitude={city.latitude}
          anchor="bottom"
          onClick={e => {
            // If we let the click event propagates to the map, it will immediately close the popup
            // with `closeOnClick: true`
            e.originalEvent.stopPropagation();
            setPopupInfo(city);
            // setViewState({
            //   ...viewState,
            //   longitude: city.longitude,
            //   latitude: city.latitude
            // })
          }}
        >
          <Pin />
        </Marker>
      )),
    []
  );

  // const fetchGeocode = async () => {
  //   if (!query) return;
  //   setLoading(true);
  //   setError("");

  //   try {
  //     const response = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`);
  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.error || "Failed to fetch data");
  //     }

  //     setResult(data);
  //   } catch (err) {
  //     setError(err instanceof Error ? err.message : "An error occurred");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const onTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }
  const onSearchBoxChange = (d: string) => {
    setQuery(d)
  }

  return (
    <MainTemplate>
      <div className="flex flex-1">
        <div className="p-2 md:p-10 rounded-tl-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col gap-2 flex-1 w-full h-full">
          {/* Searchbar receives location, and then there will be different criteria */}
          {/* @ts-ignore */}
          <SearchBox
            accessToken='pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ'
            options={{
              language: 'en',
              country: 'US', // replace with SG
            }}
            value={query}
            onChange={onSearchBoxChange}
          />
          {/* <input type='text' className='dark:bg-neutral-800 bg-neutral-100 border dark:border-neutral-900 border-neutral-200 dark:text-white text-black py-3 px-4 focus:border-neutral-500 focus:outline-none focus:ring-0 rounded-md' placeholder="Search for location" value={query} onChange={onTextChange}/> */}
          {/* <Input placeholder="Search for location" value={location} onChange={onTextChange}/> */}
          {/* <Map
            // https://visgl.github.io/react-map-gl/docs/get-started/mapbox-tokens
            // change to .env variable
            mapboxAccessToken="pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ"
            initialViewState={{
              longitude: -100,
              latitude: 40,
              zoom: 3.5
            }}
            style={{width: 600, height: 400, borderWidth: 1, borderRadius: 16}}
            mapStyle="mapbox://styles/mapbox/streets-v9"
          /> */}
          <Map
            // initialViewState={{
            //   latitude: 40,
            //   longitude: -100,
            //   zoom: 3.5,
            //   bearing: 0,
            //   pitch: 0
            // }}
            {...viewState}
            onMove={evt => setViewState(evt.viewState)}
            mapStyle="mapbox://styles/mapbox/dark-v9"
            mapboxAccessToken='pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ'
            style={{borderRadius: 8}}
          >
            <GeolocateControl position="top-left" />
            <FullscreenControl position="top-left" />
            <NavigationControl position="top-left" />
            <ScaleControl />

            {pins}

            {popupInfo && (
              <Popup
                anchor="top"
                longitude={Number(popupInfo.longitude)}
                latitude={Number(popupInfo.latitude)}
                onClose={() => setPopupInfo(null)}
              >
                <div>
                  {popupInfo.city}, {popupInfo.state} |{' '}
                  <a
                    target="_new"
                    href={`http://en.wikipedia.org/w/index.php?title=Special:Search&search=${popupInfo.city}, ${popupInfo.state}`}
                  >
                    Wikipedia
                  </a>
                </div>
                <img width="100%" src={popupInfo.image} />
              </Popup>
            )}
          </Map>
          {popupInfo && (
            <div>
              <h2 className="text-white">Location: {popupInfo.city}</h2>
              <h2 className="text-white">Name: {popupInfo.latitude}</h2>
              <h2 className="text-white">Price: {popupInfo.longitude}</h2>
            </div>
          )}
          {/* {result} */}
        </div>
      </div>
    </MainTemplate>
  );
};

/**
 * Todo:
 * [] Icon in text input
 * [] Checkbox of the 4 search criteria
 */

/**
 * 
 * 
 */