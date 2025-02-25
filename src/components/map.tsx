'use client';

import React, { useEffect, useRef, useState } from 'react';
import mapboxgl, { MapMouseEvent, MapOptions } from 'mapbox-gl';
import { useMainStore } from '@/store/main.store';

import 'mapbox-gl/dist/mapbox-gl.css';
import { MAP_STYLE } from '@/consts/mapbox.const';
import { createRoot } from 'react-dom/client';
import { LiveNotification } from './popover/live-notification.component';
import async from 'async';
import { ACTIVITY_ICONS } from '@/consts/trans.const';
import _ from 'lodash';
import { IActivity } from '@/store/main.type';

const CustomMap = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapContainerRef: any = useRef();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { darkMode, map, setMap, zoom, setMapChanged, mapChanged, mapboxPopupListeners } =
    useMainStore();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const markerRef = useRef<mapboxgl.Marker | null>(null);
  const { setMarker, activities, pinMode } = useMainStore();
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  const isPinMode = useRef<boolean>(false);

  useEffect(() => {
    console.log('dark mode:', darkMode);
    if (!map) return;

    if (darkMode) setMap(map.setStyle(MAP_STYLE.DARK));
    else setMap(map.setStyle(MAP_STYLE.LIGHT));
    setMapChanged(Date.now());
    // map.fire('load');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [darkMode]);

  useEffect(() => {
    if (!map) return;
    map.setZoom(zoom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom]);

  const loadImages = () => {
    return new Promise((resolve) => {
      let actType = 1;
      async.eachSeries(
        ACTIVITY_ICONS,
        (item, callback) => {
          if (!map) return;
          map.loadImage(item, (error, image) => {
            if (error) {
              console.log('error:', item);
            }
            if (!map) return;
            if (!image) return;

            if (!map.hasImage(`activity-type${actType}`)) {
              map.addImage(`activity-type${actType}`, image);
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

  const popupHandler = (e: MapMouseEvent, key: string) => {
    if (!map) return;
    if (!e.features) return;
    // eslint-disable-next-line @typescript-eslint/no-non-null-asserted-optional-chain
    const { title, description, location, id, time, verified } = e.features[0]?.properties!;

    // Create the custom React component
    const popupContent = document.createElement('div');
    const root = createRoot(popupContent); // Use createRoot instead of ReactDOM.render
    root.render(
      <LiveNotification
        title={title}
        description={description}
        // eslint-disable-next-line @next/next/no-img-element
        icon={<img src={ACTIVITY_ICONS[parseInt(key[4]) - 1]} alt='raid' />}
        verificationStatus={verified}
        location={location}
        time={time}
        activityType='ICE Raid'
        note={description}
        id={id}
      />
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const coordinates = (e.features[0]?.geometry as any)?.coordinates?.slice();
    while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
      coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
    }
    map.flyTo({ center: [coordinates[0], coordinates[1]], zoom: 15 });
    new mapboxgl.Popup().setLngLat(coordinates).setDOMContent(popupContent).addTo(map);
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
    const _map = new mapboxgl.Map(option);
    setMap(_map);
    setMapChanged(Date.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    isPinMode.current = pinMode;
    if (!pinMode && markerRef.current) {
      markerRef.current.remove();
      setMarker(undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinMode]);

  useEffect(() => {
    setMapLoaded(false);
    if (!map) return;

    console.log('adding map changed', map, map);
    map.on('click', (e) => {
      if (!isPinMode.current) {
        if (markerRef.current) {
          // map._removeMarker(marker);
          markerRef.current.remove();
        }
        return;
      }
      if (!map) return;
      const { lng, lat } = e.lngLat;

      // Remove old marker
      if (markerRef.current) {
        // map._removeMarker(marker);
        markerRef.current.remove();
      }
      console.log('marking position:', lng, lat);
      // Add new marker
      const newMarker = new mapboxgl.Marker().setLngLat([lng, lat]).addTo(map);
      setMarker(newMarker);
      markerRef.current = newMarker;
    });

    map.on('style.load', async () => {
      if (!map) return;

      await loadImages();

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const dataByType: { [key: string]: any[] } = {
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
        if (!map) return;
        if (!map.getSource(`places-${key}`)) {
          map.addSource(`places-${key}`, {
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
                    id: subItem.id,
                    time: subItem.created_at,
                    verified: subItem.verified,
                  },
                };
              }),
            },
          });

          if (!map.getLayer(`places-${key}`)) {
            map.addLayer({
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

        if (!mapboxPopupListeners[key]) {
          map.on('click', `places-${key}`, (e: MapMouseEvent) => popupHandler(e, key));
          mapboxPopupListeners[key] = 'added';
        }
      });
      console.log('map loaded:');

      setMapLoaded(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapChanged]);

  useEffect(() => {
    if (!mapLoaded) return;
    console.log('=-================= activities changing');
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
      if (!map) return;
      const placeSource = map.getSource(`places-${key}`) as mapboxgl.GeoJSONSource;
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
              id: subItem.id,
              time: subItem.created_at,
              verified: subItem.verified,
            },
          };
        });

        placeSource.setData(geojson as GeoJSON.GeoJSON); // Update the source
      } else {
        console.error('Source data is not a valid FeatureCollection');
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapLoaded, activities]);

  return <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} />;
};

export default CustomMap;
