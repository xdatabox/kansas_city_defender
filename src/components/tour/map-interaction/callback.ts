import { STATUS, CallBackProps } from 'react-joyride';
import { useMainStore } from '@/store/main.store';

export const mapInteractionCallback = (data: CallBackProps) => {
  if (!data) return;
  const { action, status } = data;
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { setTourKey } = useMainStore();

  // Detect when the user skips the tour
  if (action === 'skip') {
    console.log('User skipped the tour.');
    setTourKey('');
  }

  // Detect when the last step is completed
  if (status === STATUS.FINISHED) {
    console.log('User completed the tour.');
    setTourKey('');
  }
};
