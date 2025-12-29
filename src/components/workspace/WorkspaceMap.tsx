'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Workspace } from '@/types/workspace';

interface WorkspaceMapProps {
  workspaces: Workspace[];
}

export default function WorkspaceMap({ workspaces }: WorkspaceMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  
  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v10',
      center: [-96, 37.8],
      zoom: 3
    });

    workspaces.forEach(workspace => {
      const coordinates = [
        -95 + Math.random() * 10,
        35 + Math.random() * 5
      ];
      
      new mapboxgl.Marker()
        .setLngLat(coordinates as [number, number])
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
    };
  }, [workspaces]);

  return <div ref={mapContainer} className="h-full w-full"/>;
}