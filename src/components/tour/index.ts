import { mapInteractionSteps, mapInteractionStepsMobile } from './map-interaction/steps';
import { mapInteractionCallback } from './map-interaction/callback';
import { Step, CallBackProps } from 'react-joyride';

interface ITourOption {
  steps: Step[];
  stepsMobile: Step[];
  callback: (props: CallBackProps) => void;
}

export const tourInfo: { [key: string]: ITourOption } = {
  map_interaction: {
    steps: mapInteractionSteps,
    stepsMobile: mapInteractionStepsMobile,
    callback: mapInteractionCallback,
  },
};
