export interface IActivity {
  id: string;
  title: string;
  message: string;
  created_at: string;
  occured_at: string;
  activity_type: number;
  lng: number;
  lat: number;
  location: string;
  file: string;
  user_id: string;
  is_read?: boolean;
  verified?: boolean;
}

export interface IUserActivity {
  id: string;
  user_id: string;
  activity_id: string;
  is_read: boolean;
  created_at: string;
}
