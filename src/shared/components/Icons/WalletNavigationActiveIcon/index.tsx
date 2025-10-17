import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon.ts';

export const WalletNavigationActiveIcon: FC<IIcon> = ({
  className = '',
  width = 20,
  height = 20,
  fill = '#F3F3F0',
}) => (
  <svg
    width={width}
    height={height}
    viewBox='0 0 718 618'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      opacity='0.4'
      d='M392.333 209H192.333'
      stroke='white'
      strokeWidth='50'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M692.34 274.673V343.34C692.34 361.673 677.673 376.673 659.007 377.34H593.673C557.673 377.34 524.673 351.007 521.673 315.007C519.673 294.007 527.673 274.34 541.673 260.673C554.007 248.007 571.007 240.673 589.673 240.673H659.007C677.673 241.34 692.34 256.34 692.34 274.673Z'
      stroke='white'
      strokeWidth='50'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M541.667 260.667C527.667 274.333 519.667 294 521.667 315C524.667 351 557.667 377.333 593.667 377.333H659V425.667C659 525.667 592.334 592.333 492.334 592.333H192.334C92.3336 592.333 25.667 525.667 25.667 425.667V192.333C25.667 101.667 80.3337 38.3333 165.334 27.6666C174 26.3333 183 25.6666 192.334 25.6666H492.334C501 25.6666 509.334 25.9996 517.334 27.333C603.334 37.333 659 101 659 192.333V240.667H589.667C571 240.667 554 248 541.667 260.667Z'
      fill='white'
      fillOpacity='0.3'
      stroke='white'
      strokeWidth='50'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);
