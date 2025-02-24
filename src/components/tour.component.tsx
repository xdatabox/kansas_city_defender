'use client';

import { useEffect, useState } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import { useMainStore } from '@/store/main.store';
import { tourInfo } from './tour';

const SpotlightTour = () => {
  const { tourKey, isMobile } = useMainStore();
  const [steps, setSteps] = useState<Step[]>([]);
  const { setTourKey } = useMainStore();
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!tourKey) return;
    if (isMobile) setSteps(tourInfo[tourKey].stepsMobile);
    else setSteps(tourInfo[tourKey].steps);
    setKey((prevKey) => prevKey + 1);
  }, [tourKey]);

  const callback = (data: CallBackProps) => {
    if (!data) return;
    const { action, status } = data;
    // eslint-disable-next-line react-hooks/rules-of-hooks

    // Detect when the user skips the tour
    if (action === 'skip') {
      setKey((prevKey) => prevKey + 1);
      setTourKey('');
    }

    // Detect when the last step is completed
    if (status === STATUS.FINISHED) {
      setKey((prevKey) => prevKey + 1);
      setTourKey('');
    }
  };

  return (
    <Joyride
      key={key}
      steps={steps}
      run={tourKey ? true : false}
      spotlightClicks={false}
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
          zIndex: 1000,
        },
      }}
      locale={{
        last: 'Complete', // Change "Last" to "Complete"
      }}
    />
  );
};

export default SpotlightTour;
