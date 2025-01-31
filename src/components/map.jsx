"use client";
import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";

const Map = ({ latitude = 37.7749, longitude = -122.4194, zoom = 10 }) => {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [longitude, latitude],
      zoom: zoom,
    });

    new mapboxgl.Marker().setLngLat([longitude, latitude]).addTo(map);

    return () => map.remove();
  }, [latitude, longitude, zoom]);

  return <div ref={mapContainerRef} className="w-full h-[500px]" />;
};

export default Map;
