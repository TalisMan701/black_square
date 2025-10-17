import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const WearMenuIcon: FC<IIcon> = ({width = 24, height = 24, fill = '#FFFFFF', className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 24 24'
    >
      <g clipPath='url(#clip0_2207_4848)'>
        <path
          fill={fill}
          fillRule='evenodd'
          d='M11.25 3.01v-.02a.75.75 0 11.75.76.75.75 0 00-.75.75v.995l-3.258 1.3-1.764.588a6.75 6.75 0 00-4.185 4.034l-1.245 3.32a.75.75 0 00.367.934l4.084 2.043-.001 4.786a.75.75 0 00.75.75H18a.75.75 0 00.75-.75v-4.789l4.085-2.04a.75.75 0 00.368-.934l-1.243-3.318a6.75 6.75 0 00-4.193-4.04l-1.756-.582-3.262-1.306v-.37a2.251 2.251 0 10-2.999-2.12.75.75 0 001.5.009zM9.6 7.769a3.75 3.75 0 004.8-.002l-2.396-.958-2.403.96z'
          clipRule='evenodd'
        ></path>
      </g>
      <defs>
        <clipPath id='clip0_2207_4848'>
          <path fill={fill} d='M0 0H24V24H0z'></path>
        </clipPath>
      </defs>
    </svg>
  );
};
