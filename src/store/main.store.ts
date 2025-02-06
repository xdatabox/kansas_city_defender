import { create } from 'zustand';
import { Map } from 'mapbox-gl';
import { User } from '@supabase/supabase-js';
interface IMainState {
  map: Map | undefined;
  setMap: (_map: Map) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  userInfo: User | undefined;
  setUserInfo: (info: User) => void;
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
}));
