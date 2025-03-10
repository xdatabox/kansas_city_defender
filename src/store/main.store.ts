import { create } from 'zustand';
import { Map, Marker } from 'mapbox-gl';
import { User } from '@supabase/supabase-js';
import { ILocationInfo } from '@/utils/mapbox.util';
import { IActivity, IUserActivity } from './main.type';
interface IMainState {
  map: Map | undefined;
  setMap: (_map: Map | undefined) => void;
  mapChanged: number;
  setMapChanged: (time: number) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  userInfo: User | undefined;
  setUserInfo: (info: User) => void;
  isMobile: boolean;
  setIsMobile: (flag: boolean) => void;
  zoom: number;
  setZoom: (zoom: number) => void;
  marker: Marker | undefined;
  setMarker: (marker: Marker | undefined) => void;
  selectedLocation: ILocationInfo;
  setSelectedLocation: (location: ILocationInfo) => void;
  fileUrl: string;
  setFileUrl: (fileUrl: string) => void;
  activities: IActivity[] | [];
  setActivities: (activities: IActivity[]) => void;
  addActivity: (acitivity: IActivity) => void;
  removeActivity: (activityId: string) => void;
  userActivities: IUserActivity[] | [];
  setUserActivities: (userActivities: IUserActivity[]) => void;
  addUserActivity: (userActivity: IUserActivity) => void;
  removeUserActivity: (userActivityId: string) => void;
  unreadNotificationsCount: number;
  setUnreadNotificationsCount: (unreadNotificationsCount: number) => void;
  mapboxPopupListeners: { [key: string]: string };
  isAdmin: boolean;
  setAdmin: (isAdmin: boolean) => void;
  pinMode: boolean;
  setPinMode: (mode: boolean) => void;
  dateFrom: number;
  dateTo: number;
  setDateFrom: (from: number) => void;
  setDateTo: (to: number) => void;
  tourKey: string;
  setTourKey: (key: string) => void;
  defenderTour: boolean;
  setDefenderTour: (flag: boolean) => void;
  mobileShowmoreOpened: boolean;
  setMobileShowmoreOpened: (flag: boolean) => void;
  dateMode: boolean;
  setDateMode: (mode: boolean) => void;
  occuredDate: Date | undefined;
  setOccuredDate: (date: Date | undefined) => void;
}

export const useMainStore = create<IMainState>((set) => ({
  darkMode: false,
  setDarkMode: (dark) => set({ darkMode: dark }),

  map: undefined,
  setMap: (map) => set({ map }),

  mapChanged: 0,
  setMapChanged: (time: number) => set({ mapChanged: time }),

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

  fileUrl: '',
  setFileUrl: (fileUrl) => set({ fileUrl }),

  activities: [],
  setActivities: (activities: IActivity[]) => set({ activities: [...activities] }),
  addActivity: (newActivity: IActivity) =>
    set((state) => ({
      activities: [
        newActivity,
        ...state.activities.filter((activity) => activity.id !== newActivity.id),
      ],
    })),
  removeActivity: (activityId: string) =>
    set((state) => ({
      activities: state.activities.filter((activity) => activity.id !== activityId),
    })),

  userActivities: [],
  setUserActivities: (userActivities: IUserActivity[]) => set({ userActivities }),
  addUserActivity: (userActivity: IUserActivity) =>
    set((state) => ({ userActivities: [...state.userActivities, userActivity] })),
  removeUserActivity: (userActivityId: string) =>
    set((state) => ({
      userActivities: state.userActivities.filter(
        (userActivity) => userActivity.id !== userActivityId
      ),
    })),

  unreadNotificationsCount: 0,
  setUnreadNotificationsCount: (unreadNotificationsCount: number) =>
    set({ unreadNotificationsCount }),
  mapboxPopupListeners: {},

  isAdmin: false,
  setAdmin: (isAdmin: boolean) => set({ isAdmin }),

  pinMode: false,
  setPinMode: (mode: boolean) => set({ pinMode: mode }),

  dateFrom: 0,
  dateTo: 0,
  setDateFrom: (from: number) => set({ dateFrom: from }),
  setDateTo: (to: number) => set({ dateTo: to }),

  tourKey: '',
  setTourKey: (key: string) => set({ tourKey: key }),

  defenderTour: true,
  setDefenderTour: (flag: boolean) => set({ defenderTour: flag }),

  mobileShowmoreOpened: false,
  setMobileShowmoreOpened: (flag: boolean) => set({ mobileShowmoreOpened: flag }),

  dateMode: false,
  setDateMode: (mode: boolean) => set({ dateMode: mode }),

  occuredDate: undefined,
  setOccuredDate: (date) => set({ occuredDate: date }),
}));
