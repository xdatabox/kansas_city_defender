import { create } from 'zustand';
import { Map } from 'mapbox-gl';

interface IMainState {
  map: Map | undefined;
  setMap: (_map: Map) => void;
}

export const useMainStore = create<IMainState>((set) => ({
  map: undefined,
  setMap: (map) => set((state) => (state.map === map ? state : { map })),
}));
