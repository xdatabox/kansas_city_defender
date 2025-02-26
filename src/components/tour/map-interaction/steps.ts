import { Step } from 'react-joyride';

export const mapInteractionSteps: Step[] = [
  {
    target: '#tour-map-interaction-container',
    content:
      'This is your interactive map. You can zoom in, filter events, and find reports near your location.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-pin',
    content: 'You can drop a pin to mark a specific location on the map.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-change-theme',
    content: 'Click here to switch the map theme and customize your viewing experience.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-legend',
    content: 'Understand what every symbol means by viewing the legend.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-self',
    content: 'Click here to find your current location on the map.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-zoom',
    content:
      'You can adjust the map view by zooming in or out to explore details or get a broader perspective.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-report-activity',
    content: 'Click here to report new sightings or activities in your area.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-know-your-rights',
    content: 'Read this guide to understand how to identify operations and stay informed.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-rapid-response-hub',
    content:
      'Need immediate assistance? Check out the Rapid Response Hub to connect with our Verified Org Partners.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-help',
    content: 'To re-view any of these instructions, just click here.',
    disableBeacon: false,
    spotlightClicks: false,
  },
];

export const mapInteractionStepsMobile: Step[] = [
  {
    target: '#tour-map-interaction-container',
    content:
      'This is your interactive map. You can zoom in, filter events, and find reports near your location.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-pin',
    content: 'You can drop a pin to mark a specific location on the map.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-change-theme',
    content: 'Click here to switch the map theme and customize your viewing experience.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-legend',
    content: 'Understand what every symbol means by viewing the legend.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-self',
    content: 'Click here to find your current location on the map.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-interaction-zoom',
    content:
      'You can adjust the map view by zooming in or out to explore details or get a broader perspective.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-mobile-expand',
    content: 'To proceed to the next step in the tour, open this menu here',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-report-activity',
    content: 'Click here to report new sightings or activities in your area.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-know-your-rights',
    content: 'Read this guide to understand how to identify operations and stay informed.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-rapid-response-hub',
    content:
      'Need immediate assistance? Check out the Rapid Response Hub to connect with our Verified Org Partners.',
    disableBeacon: true,
    spotlightClicks: false,
  },
  {
    target: '#tour-map-help',
    content: 'To re-view any of these instructions, just click here.',
    // disableBeacon: true,
    spotlightClicks: false,
  },
];
