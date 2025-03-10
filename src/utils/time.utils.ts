export const timeAgo = (date: string) => {
  const now = Date.now();
  const from = new Date(date).getTime();
  const diffInSeconds = Math.floor((now - from) / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInWeeks = Math.floor(diffInDays / 7);
  const diffInMonths = Math.floor(diffInDays / 30.436875); // average days in a month
  const diffInYears = Math.floor(diffInDays / 365.25); // average days in a year

  if (diffInSeconds < 60) {
    return 'just now';
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes === 1 ? '' : 's'} ago`;
  } else if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours === 1 ? '' : 's'} ago`;
  } else if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays === 1 ? '' : 's'} ago`;
  } else if (diffInWeeks < 5) {
    return `${diffInWeeks} week${diffInWeeks === 1 ? '' : 's'} ago`;
  } else if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths === 1 ? '' : 's'} ago`;
  } else {
    return `${diffInYears} year${diffInYears === 1 ? '' : 's'} ago`;
  }
};

// Function to get the ordinal suffix for a day (e.g., "1st", "2nd", "3rd", "4th", etc.)
function getOrdinalSuffix(day: number) {
  const j = day % 10,
    k = day % 100;
  if (j === 1 && k !== 11) {
    return 'st';
  }
  if (j === 2 && k !== 12) {
    return 'nd';
  }
  if (j === 3 && k !== 13) {
    return 'rd';
  }
  return 'th';
}

export const formatDate = (date: string) => {
  const d = new Date(date);

  // Array of weekday names
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Get the day of the week (e.g., "Friday")
  const dayOfWeek = weekdays[d.getDay()];

  // Get the day of the month (e.g., "25")
  const dayOfMonth = d.getDate();

  // Get the ordinal suffix for the day (e.g., "th", "st", "nd", "rd")
  const ordinalSuffix = getOrdinalSuffix(dayOfMonth);

  // Get the time in 12-hour format (e.g., "1:36PM")
  const hours = d.getHours() % 12 || 12; // Convert hours to 12-hour format
  const minutes = d.getMinutes().toString().padStart(2, '0'); // Ensure two digits for minutes
  const ampm = d.getHours() >= 12 ? 'PM' : 'AM'; // Determine AM/PM

  // Format the final date string
  return `${dayOfWeek} ${dayOfMonth}${ordinalSuffix}, ${hours}:${minutes}${ampm}`;
};

export const getSimpleDateFormat = (date: number) => {
  const time = new Date(date);
  const years = time.getFullYear();
  const months = time.getMonth() + 1;
  const dates = time.getDate();

  return `${months < 10 ? `0${months}` : months}.${dates < 10 ? `0${dates}` : dates}.${years}`;
};

export function formatToISOString(date: Date) {
  return date.toISOString().replace(/T/, ' ').replace(/-/g, '.');
}
