import {useEffect} from 'react';

export function useInterval(
  f: () => void,
  onStop: () => void,
  interval: number,
  dep: any,
  isStopped: boolean,
) {
  useEffect(() => {
    let timeout: string | number | NodeJS.Timeout | undefined;
    if (!isStopped) {
      timeout = setTimeout(f, interval);
    }
    if (isStopped) {
      clearTimeout(timeout);
      onStop();
    }
    return () => clearTimeout(timeout);
    // eslint-disable-next-line
  }, dep);
}
