'use client';

import { useEffect, useState } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import { useMainStore } from '@/store/main.store';
import { tourInfo } from './tour';

const SpotlightTour = () => {
  const { tourKey } = useMainStore();
  const [steps, setSteps] = useState<Step[]>([]);
  const { setTourKey } = useMainStore();
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!tourKey) return;
    setSteps(tourInfo[tourKey].steps);
    setKey((prevKey) => prevKey + 1);
  }, [tourKey]);

  const callback = (data: CallBackProps) => {
    if (!data) return;
    const { action, status } = data;
    // eslint-disable-next-line react-hooks/rules-of-hooks

    console.log('action:', action);
    // Detect when the user skips the tour
    if (action === 'skip') {
      setKey((prevKey) => prevKey + 1);
      console.log('User skipped the tour.');
      setTourKey('');
    }

    // Detect when the last step is completed
    if (status === STATUS.FINISHED) {
      setKey((prevKey) => prevKey + 1);
      console.log('User completed the tour.');
      setTourKey('');
    }

    if (action === 'next') {
      setKey((prevKey) => prevKey);
    }
  };

  return (
    <Joyride
      key={key}
      steps={steps}
      run={tourKey ? true : false}
      spotlightClicks={true}
      continuous
      showSkipButton
      showProgress
      disableOverlayClose={true}
      disableScrolling={true}
      scrollToFirstStep={false}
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
          primaryColor: '#ff9800',
          textColor: '#fff',
          zIndex: 1000,
        },
      }}
    />
  );
};

export default SpotlightTour;
