'use client';

import React, { useEffect, useRef } from 'react';
import mapboxgl, { Map, MapMouseEvent, MapOptions } from 'mapbox-gl';
import { useMainStore } from '@/store/main.store';

import 'mapbox-gl/dist/mapbox-gl.css';
import { MAP_STYLE } from '@/consts/mapbox.const';
import { createRoot } from 'react-dom/client';
import { LiveNotification } from './popover/live-notification.component';

const CustomMap = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapContainerRef: any = useRef();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { darkMode, map, setMap, zoom } = useMainStore();
  const mapRef = useRef<Map>();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const markerRef = useRef<mapboxgl.Marker | null>(null);

  useEffect(() => {
    console.log('dark mode:', darkMode);
    if (!mapRef.current) return;

    if (darkMode) mapRef.current.setStyle(MAP_STYLE.DARK);
    else mapRef.current.setStyle(MAP_STYLE.LIGHT);
    // mapRef.current.fire('load');
  }, [darkMode]);

  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setZoom(zoom);
  }, [zoom]);

  useEffect(() => {
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

    const option: MapOptions = {
      container: mapContainerRef.current,
      style: darkMode ? MAP_STYLE.DARK : MAP_STYLE.LIGHT,
      center: [-98.5821872, 38.27312], // starting position [lng, lat]
      zoom: 9, // starting zoom
      attributionControl: false,
    };

    if (!mapRef.current && !map) {
      mapRef.current = new mapboxgl.Map(option);
      setMap(mapRef.current);

      // mapRef.current.on('click', (e) => {
      //   if (!mapRef.current) return;
      //   console.log('aaaaaaaaaaa');
      //   const { lng, lat } = e.lngLat;

      //   // Remove old marker
      //   if (markerRef.current) {
      //     // mapRef.current._removeMarker(marker);
      //     markerRef.current.remove();
      //   }
      //   console.log('marking position:', lng, lat);
      //   // Add new marker
      //   const newMarker = new mapboxgl.Marker().setLngLat([lng, lat]).addTo(mapRef.current);
      //   markerRef.current = newMarker;
      // });

      mapRef.current.on('load', () => {
        if (!mapRef.current) return;
        mapRef.current.loadImage('./images/notifications/ice-raid.png', (error, image) => {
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
                      coordinates: [-98.62681915800754, 38.29834375648343],
                    },
                    properties: {
                      title: 'SE 40 Road',
                      description: 'This is a custom description for SE 40 Road.',
                    },
                  },
                  {
                    type: 'Feature',
                    geometry: {
                      type: 'Point',
                      coordinates: [-98.54957153837877, 38.22852582895109],
                    },
                    properties: {
                      title: 'NE 190th St',
                      description: 'This is a custom description for NE 190th St.',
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
        });
      });

      mapRef.current.on('click', 'places', (e: MapMouseEvent) => {
        if (!mapRef.current) return;
        if (!e.features) return;
        // eslint-disable-next-line @typescript-eslint/no-non-null-asserted-optional-chain
        const { title, description } = e.features[0]?.properties!;

        // Create the custom React component
        const popupContent = document.createElement('div');
        const root = createRoot(popupContent); // Use createRoot instead of ReactDOM.render
        root.render(
          <LiveNotification
            title='ICE RAID REPORTED'
            description={description}
            icon={<img src='./images/notifications/ice-raid.png' alt='raid' />}
            verificationStatus='Community Verified'
            location={title}
            time={Date.now()}
            activityType='ICE Raid'
            note='ICE checkpoint near the gas station, multiple vehicles stopped'
          />
        );

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const coordinates = (e.features[0]?.geometry as any)?.coordinates?.slice();
        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
          coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        new mapboxgl.Popup()
          .setLngLat(coordinates)
          .setDOMContent(popupContent)
          .addTo(mapRef.current);
      });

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
