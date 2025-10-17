import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const VideoIcon: FC<IIcon> = ({width = 24, height = 24, fill = '#FFFFFF', className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 24 24'
    >
      <path
        fill={fill}
        d='M16.19 2.5H7.81C4.17 2.5 2 4.67 2 8.31v8.37c0 3.65 2.17 5.82 5.81 5.82h8.37c3.64 0 5.81-2.17 5.81-5.81V8.31c.01-3.64-2.16-5.81-5.8-5.81zm-1.53 11.73l-1.28.74-1.28.74c-1.65.95-3 .17-3-1.73v-2.96c0-1.91 1.35-2.68 3-1.73l1.28.74 1.28.74c1.65.95 1.65 2.51 0 3.46z'
      ></path>
    </svg>
  );
};
