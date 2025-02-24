import { Step } from 'react-joyride';

export const mapInteractionSteps: Step[] = [
  {
    target: '#tour-map-interaction-container',
    content:
      'This is your interactive map. You can zoom in, filter events, and find reports near your location.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-pin',
    content: 'You can drop a pin to mark a specific location on the map.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-change-theme',
    content: 'Click here to switch the map theme and customize your viewing experience.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-legend',
    content: 'Understand what every symbol means by viewing the legend.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-self',
    content: 'Click here to find your current location on the map.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-zoom',
    content:
      'You can adjust the map view by zooming in or out to explore details or get a broader perspective.',
    disableBeacon: true,
  },
  {
    target: '#tour-report-activity',
    content: 'Click here to report new sightings or activities in your area.',
    disableBeacon: true,
  },
  {
    target: '#tour-know-your-rights',
    content: 'Read this guide to understand how to identify operations and stay informed.',
    disableBeacon: true,
  },
  {
    target: '#tour-rapid-response-hub',
    content:
      'Need immediate assistance? Check out the Rapid Response Hub to connect with our Verified Org Partners.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-help',
    content: 'To re-view any of these instructions, just click here.',
    disableBeacon: false,
  },
];

export const mapInteractionStepsMobile: Step[] = [
  {
    target: '#tour-map-interaction-container',
    content:
      'This is your interactive map. You can zoom in, filter events, and find reports near your location.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-pin',
    content: 'You can drop a pin to mark a specific location on the map.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-change-theme',
    content: 'Click here to switch the map theme and customize your viewing experience.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-legend',
    content: 'Understand what every symbol means by viewing the legend.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-self',
    content: 'Click here to find your current location on the map.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-interaction-zoom',
    content:
      'You can adjust the map view by zooming in or out to explore details or get a broader perspective.',
    disableBeacon: true,
  },
  {
    target: '#tour-map-help',
    content: 'To re-view any of these instructions, just click here.',
    // disableBeacon: true,
  },
];
