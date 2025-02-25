'use client';

import { useEffect, useState } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import { useMainStore } from '@/store/main.store';
import { tourInfo } from './tour';

const SpotlightTour = () => {
  const { tourKey, isMobile, mobileShowmoreOpened, setMobileShowmoreOpened } = useMainStore();
  const [steps, setSteps] = useState<Step[]>([]);
  const { setTourKey } = useMainStore();
  const [key, setKey] = useState(0);
  const [stepIndex, setStepIndex] = useState<number>(0);

  useEffect(() => {
    if (!tourKey) return;
    if (isMobile) setSteps(tourInfo[tourKey].stepsMobile);
    else setSteps(tourInfo[tourKey].steps);
    setKey((prevKey) => prevKey + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourKey]);

  useEffect(() => {
    if (mobileShowmoreOpened)
      setTimeout(() => {
        setStepIndex(stepIndex + 1);
      }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileShowmoreOpened]);

  const callback = (data: CallBackProps) => {
    if (!data) return;
    const { action, status, index, type } = data;
    // eslint-disable-next-line react-hooks/rules-of-hooks

    console.log('moving:', type, index);
    if (type === 'step:after' && action === 'next') {
      // Perform your custom operation here
      console.log(`Custom operation for step ${index}`);

      setStepIndex(index + 1); // Manually advance stepIndex
      // Simulate a delay before proceeding to the next step
      // setTimeout(() => {
      // }, 100); // Delay for 2 seconds (change as needed)
    }

    if (type === 'step:after' && action === 'prev') {
      // Perform your custom operation here
      console.log(`Custom operation for step ${index}`);

      setStepIndex(index - 1); // Manually advance stepIndex
      // Simulate a delay before proceeding to the next step
      // setTimeout(() => {
      // }, 100); // Delay for 2 seconds (change as needed)
    }

    if (index === steps.length - 1) setMobileShowmoreOpened(false);

    // Detect when the user skips the tour
    if (action === 'skip') {
      setKey((prevKey) => prevKey + 1);
      setTourKey('');
      setStepIndex(0);
    }

    // Detect when the last step is completed
    if (status === STATUS.FINISHED) {
      setKey((prevKey) => prevKey + 1);
      setTourKey('');
      setStepIndex(0);
    }
  };

  return (
    <Joyride
      key={key}
      steps={steps}
      run={tourKey ? true : false}
      stepIndex={stepIndex}
      // spotlightClicks={false}
      continuous={true}
      showSkipButton
      showProgress={true}
      disableOverlayClose={true}
      hideCloseButton={true}
      callback={(data) => {
        if (!tourKey) return;
        callback(data);
      }}
      styles={{
        options: {
          arrowColor: '#333',
          backgroundColor: '#333',
          overlayColor: 'rgba(0, 0, 0, 0.3)',
          primaryColor: '#FF1616',
          textColor: '#fff',
          zIndex: 9999,
        },
        buttonNext: {
          display: isMobile && stepIndex === 6 ? 'none' : 'block',
        },
      }}
      locale={{
        last: 'Complete', // Change "Last" to "Complete"
      }}
    />
  );
};

export default SpotlightTour;
