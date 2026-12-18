// React
import { MouseEvent, useRef } from 'react';

export function useBackdropClose(close: () => void) {
  const pressedOnBackdrop = useRef(false);

  return {
    onMouseDown: (event: MouseEvent<HTMLElement>) => {
      pressedOnBackdrop.current = event.target === event.currentTarget;
    },
    onClick: (event: MouseEvent<HTMLElement>) => {
      const closing = pressedOnBackdrop.current && event.target === event.currentTarget;
      pressedOnBackdrop.current = false;
      if (closing) close();
    },
  };
}
