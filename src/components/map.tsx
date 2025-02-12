'use client';

import React, { useEffect, useRef, useState } from 'react';
import mapboxgl, { Map, MapMouseEvent, MapOptions } from 'mapbox-gl';
import { useMainStore } from '@/store/main.store';

import 'mapbox-gl/dist/mapbox-gl.css';
import { MAP_STYLE } from '@/consts/mapbox.const';
import { createRoot } from 'react-dom/client';
import { LiveNotification } from './popover/live-notification.component';
import { supabase } from '@/lib/supabase.lib';
import async from 'async';
import { ACTIVITY_ICONS } from '@/consts/trans.const';
import _ from 'lodash';
import { IActivity } from '@/store/main.type';

const CustomMap = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapContainerRef: any = useRef();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { darkMode, map, setMap, zoom } = useMainStore();
  const mapRef = useRef<Map>();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const markerRef = useRef<mapboxgl.Marker | null>(null);
  const { setMarker, activities, addActivity } = useMainStore();
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);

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

  const loadImages = () => {
    return new Promise((resolve) => {
      let actType = 1;
      async.each(
        ACTIVITY_ICONS,
        (item, callback) => {
          if (!mapRef.current) return;
          mapRef.current.loadImage(item, (error, image) => {
            if (error) {
              console.log('error:', item);
            }
            if (!mapRef.current) return;
            if (!image) return;

            if (!mapRef.current.hasImage(`activity-type${actType}`)) {
              mapRef.current.addImage(`activity-type${actType}`, image);
            }
            actType += 1;
            callback(null);
          });
        },
        (err) => {
          if (err) console.log('loading image error');
          else {
            console.log('loading image finished');
            resolve(true);
          }
        }
      );
    });
  };
  useEffect(() => {
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

    const option: MapOptions = {
      container: mapContainerRef.current,
      style: darkMode ? MAP_STYLE.DARK : MAP_STYLE.LIGHT,
      center: [-94.57791593679839, 39.1006011], // starting position [lng, lat]
      zoom: 9, // starting zoom
      attributionControl: false,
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
        setMarker(newMarker);
        markerRef.current = newMarker;
      });

      mapRef.current.on('load', async () => {
        if (!mapRef.current) return;
        const { data, error } = await supabase.from('activities').select('*');
        if (error) return;

        console.log('loaded data:', data);
        await loadImages();

        console.log('after image loaded');
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const dataByType: { [key: string]: any[] } = {
          type1: [],
          type2: [],
          type3: [],
          type4: [],
          type5: [],
          type6: [],
        };
        data.map((item) => {
          const { activity_type } = item;
          const key = `type${activity_type}`;

          if (dataByType[key]) dataByType[key].push(item);
        });

        _.map(dataByType, (item, key) => {
          if (!mapRef.current) return;
          if (!mapRef.current.getSource(`places-${key}`)) {
            mapRef.current.addSource(`places-${key}`, {
              type: 'geojson',
              data: {
                type: 'FeatureCollection',
                features: item.map((subItem) => {
                  return {
                    type: 'Feature',
                    geometry: {
                      type: 'Point',
                      coordinates: [subItem.lng, subItem.lat],
                    },
                    properties: {
                      title: subItem.title,
                      description: subItem.message,
                      location: subItem.location,
                    },
                  };
                }),
              },
            });

            if (!mapRef.current.getLayer(`places-${key}`)) {
              mapRef.current.addLayer({
                id: `places-${key}`,
                type: 'symbol',
                source: `places-${key}`,
                layout: {
                  'icon-image': `activity-${key}`,
                  'text-field': ['get', 'title'],
                  'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
                  'text-offset': [0, 1.25],
                  'text-anchor': 'top',
                },
              });
            }
          }

          mapRef.current.on('click', `places-${key}`, (e: MapMouseEvent) => {
            if (!mapRef.current) return;
            if (!e.features) return;
            // eslint-disable-next-line @typescript-eslint/no-non-null-asserted-optional-chain
            const { title, description, location } = e.features[0]?.properties!;

            // Create the custom React component
            const popupContent = document.createElement('div');
            const root = createRoot(popupContent); // Use createRoot instead of ReactDOM.render
            root.render(
              <LiveNotification
                title={title}
                description={description}
                // eslint-disable-next-line @next/next/no-img-element
                icon={<img src={ACTIVITY_ICONS[parseInt(key[4]) - 1]} alt='raid' />}
                verificationStatus='Community Verified'
                location={location}
                time={Date.now()}
                activityType='ICE Raid'
                note={description}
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
        });

        setMapLoaded(true);
      });
    }

    supabase
      .channel('table:activities')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'activities' },
        (payload) => {
          const item = payload.new as IActivity;
          console.log('=========🔴🔴 new report added:', item);
          addActivity(item);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'activities' },
        (payload) => {
          console.log('Updated:', payload);
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'activities' },
        (payload) => {
          console.log('Deleted:', payload);
        }
      )
      .subscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, setMap]);

  useEffect(() => {
    if (!mapLoaded) return;

    const dataByType: { [key: string]: IActivity[] } = {
      type1: [],
      type2: [],
      type3: [],
      type4: [],
      type5: [],
      type6: [],
    };

    activities.map((item) => {
      const { activity_type } = item;
      const key = `type${activity_type}`;

      if (dataByType[key]) dataByType[key].push(item);
    });

    _.map(dataByType, (item, key) => {
      if (!mapRef.current) return;
      const placeSource = mapRef.current.getSource(`places-${key}`) as mapboxgl.GeoJSONSource;
      // Fetch the existing GeoJSON data and add the new feature
      const geojson = placeSource
        ? ((placeSource as mapboxgl.GeoJSONSource)._data as GeoJSON.FeatureCollection)
        : { type: 'FeatureCollection', features: [] };

      // Ensure it's a FeatureCollection before modifying
      if (geojson && geojson.type === 'FeatureCollection') {
        geojson.features = item.map((subItem) => {
          return {
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [subItem.lng, subItem.lat],
            },
            properties: {
              title: subItem.title,
              description: subItem.message,
              location: subItem.location,
            },
          };
        });

        placeSource.setData(geojson as GeoJSON.GeoJSON); // Update the source
      } else {
        console.error('Source data is not a valid FeatureCollection');
      }
    });
  }, [mapLoaded, activities]);

  return (
    <div
      ref={mapContainerRef}
      className='map-container'
      style={{ height: '100%', width: '100%' }}
    />
  );
};

export default CustomMap;
