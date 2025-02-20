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
    content: 'Click here to check all the reports.',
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
      'You can adjust the map view by zooming in or out to explore details or get a broader perspective..',
    disableBeacon: true,
  },
];
