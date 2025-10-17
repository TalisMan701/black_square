import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const DiamondIcon: FC<IIcon> = ({width = 24, height = 24, fill = '#6E9500', className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 24 24'
    >
      <path d='M19.125 2.25L23.25 7.875L12 21.75L0.75 7.875L4.875 2.25H19.125Z' fill='#811AE5' />
      <path
        d='M0.75 7.875L4.875 2.25H19.125L23.25 7.875L16.125 9.375H7.875L0.75 7.875Z'
        fill='#9E5DC9'
      />
      <path
        d='M4.875 2.25L7.875 9.375L12 2.25H4.875ZM19.125 2.25L16.125 9.375L12 2.25H19.125Z'
        fill='#811AE5'
      />
      <path d='M16.125 9.375L12 21.75L7.875 9.375H16.125Z' fill='#DD97F6' />
    </svg>
  );
};
