import { create } from 'zustand';
import { Map, Marker } from 'mapbox-gl';
import { User } from '@supabase/supabase-js';
import { ILocationInfo } from '@/utils/mapbox.util';
interface IMainState {
  map: Map | undefined;
  setMap: (_map: Map) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  userInfo: User | undefined;
  setUserInfo: (info: User) => void;
  isMobile: boolean;
  setIsMobile: (flag: boolean) => void;
  zoom: number;
  setZoom: (zoom: number) => void;
  marker: Marker | undefined;
  setMarker: (marker: Marker) => void;
  selectedLocation: ILocationInfo;
  setSelectedLocation: (location: ILocationInfo) => void;
}

export const useMainStore = create<IMainState>((set) => ({
  darkMode: false,
  setDarkMode: (dark) => set({ darkMode: dark }),

  map: undefined,
  setMap: (map) => set((state) => (state.map === map ? state : { map })),

  userInfo: undefined,
  setUserInfo: (info) =>
    set((state) => ({
      userInfo: { ...state.userInfo, ...info },
    })),

  isMobile: false,
  setIsMobile: (flag) => set({ isMobile: flag }),

  zoom: 11,
  setZoom: (zoom) => set({ zoom }),

  marker: undefined,
  setMarker: (marker) => set({ marker }),

  selectedLocation: {
    name: '',
    display: '',
    lng: 0,
    lat: 0,
  },
  setSelectedLocation: (location) => set({ selectedLocation: { ...location } }),
}));
