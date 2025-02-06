'use client';

import React, { useEffect, useRef } from 'react';
import mapboxgl, { Map, MapOptions } from 'mapbox-gl';
import { useMainStore } from '@/store/main.store';

import 'mapbox-gl/dist/mapbox-gl.css';

const CustomMap = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapContainerRef: any = useRef();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { darkMode, map, setMap } = useMainStore();
  const mapRef = useRef<Map>();
  const markerRef = useRef<mapboxgl.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    console.log('dark mode:', darkMode);
    if (darkMode) mapRef.current.setStyle('mapbox://styles/mapbox/dark-v11');
    else mapRef.current.setStyle('mapbox://styles/mapbox/streets-v11');
  }, [darkMode]);

  useEffect(() => {
    // TO MAKE THE MAP APPEAR YOU MUST
    // ADD YOUR ACCESS TOKEN FROM
    // https://account.mapbox.com
    mapboxgl.accessToken =
      'pk.eyJ1Ijoia2NkZWZlbmRlciIsImEiOiJjbTZuaWFrcDYwdHZwMmtwdmJ2eWF0YmM4In0.hPr2aQvMZkpEjRMsssu8uA';

    const option: MapOptions = {
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-98.5821872, 38.27312], // starting position [lng, lat]
      zoom: 9, // starting zoom
    };

    if (!mapRef.current && !map) {
      mapRef.current = new mapboxgl.Map(option);
      setMap(mapRef.current);

      mapRef.current.on('click', (e) => {
        if (!mapRef.current) return;

        const { lng, lat } = e.lngLat;

        // Remove old marker
        if (markerRef.current) {
          // mapRef.current._removeMarker(marker);
          markerRef.current.remove();
        }
        console.log('marking position:', lng, lat);
        // Add new marker
        const newMarker = new mapboxgl.Marker().setLngLat([lng, lat]).addTo(mapRef.current);
        markerRef.current = newMarker;
      });

      mapRef.current.on('load', () => {
        if (!mapRef.current) return;
        mapRef.current.loadImage(
          'https://docs.mapbox.com/mapbox-gl-js/assets/custom_marker.png',
          (error, image) => {
            if (error) throw error;
            if (!mapRef.current) return;
            if (!image) return;

            if (!mapRef.current.hasImage('custom-marker')) {
              mapRef.current.addImage('custom-marker', image);
            }

            if (!mapRef.current.getSource('places')) {
              mapRef.current.addSource('places', {
                type: 'geojson',
                data: {
                  type: 'FeatureCollection',
                  features: [
                    {
                      type: 'Feature',
                      geometry: {
                        type: 'Point',
                        coordinates: [-74.5, 40],
                      },
                      properties: {
                        title: 'Mapbox DC',
                        description: '<h1 style="color: red; font-size: 35px;">Title</h1>',
                      },
                    },
                    {
                      type: 'Feature',
                      geometry: {
                        type: 'Point',
                        coordinates: [-122.414, 37.776],
                      },
                      properties: {
                        title: 'Mapbox SF',
                        description: '<h1>Title</h1>',
                      },
                    },
                  ],
                },
              });
            }

            if (!mapRef.current.getLayer('places')) {
              mapRef.current.addLayer({
                id: 'places',
                type: 'symbol',
                source: 'places',
                layout: {
                  'icon-image': 'custom-marker',
                  'text-field': ['get', 'title'],
                  'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
                  'text-offset': [0, 1.25],
                  'text-anchor': 'top',
                },
              });
            }
          }
        );
      });

      // mapRef.current.on('click', 'places', (e: MapMouseEvent) => {
      //   if (!mapRef.current) return;
      //   if (!e.features) return;

      //   const coordinates = e.features[0]?.geometry?.coordinates?.slice();
      //   console.log('sssssssssssssssssssss:', coordinates);
      //   const description = e.features[0]?.properties?.description;
      //   while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
      //     coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
      //   }

      //   new mapboxgl.Popup().setLngLat(coordinates).setHTML(description).addTo(mapRef.current);
      // });

      // mapRef.current.on('mouseenter', 'places', () => {
      //   if (!mapRef.current) return;
      //   mapRef.current.getCanvas().style.cursor = 'pointer';
      // });

      // mapRef.current.on('mouseleave', 'places', () => {
      //   if (!mapRef.current) return;
      //   mapRef.current.getCanvas().style.cursor = '';
      // });
    }
  }, [map, setMap]);

  return (
    <div
      ref={mapContainerRef}
      className='map-container'
      style={{ height: '100%', width: '100%' }}
    />
  );
};

export default CustomMap;
