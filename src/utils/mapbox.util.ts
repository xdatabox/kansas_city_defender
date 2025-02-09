interface ILocationSearchProps {
  lng: number;
  lat: number;
}
export interface ILocationInfo {
  lng: number;
  lat: number;
  name: string;
  display: string;
}
export const getLocationInfo = async (payload: ILocationSearchProps) => {
  const { lng, lat } = payload;
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;
  const response = await fetch(url);
  const result = await response.json();
  const names = result.display_name.split(', ');
  const location: ILocationInfo = {
    lng: lng,
    lat: lat,
    display: result.display ? result.display : result.display_name,
    name: result.name ? result.name : names[0],
  };
  return location;
};
