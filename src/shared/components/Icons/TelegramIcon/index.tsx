import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const TelegramIcon: FC<IIcon> = ({width = 22, height = 23, fill = '#F0AD2C', className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 24 24'
    >
      <g clipPath='url(#clip0_2132_4546)'>
        <path
          fill='url(#paint0_linear_2132_4546)'
          d='M12.005 24.01c6.63 0 12.005-5.375 12.005-12.005C24.01 5.375 18.635 0 12.005 0 5.375 0 0 5.375 0 12.005c0 6.63 5.375 12.005 12.005 12.005z'
        ></path>
        <path
          fill='#fff'
          fillRule='evenodd'
          d='M5.428 11.875a796.745 796.745 0 016.997-3.019c3.328-1.39 4.028-1.629 4.478-1.639.1 0 .32.02.47.14.12.1.15.23.17.33.02.1.04.31.02.47-.18 1.899-.96 6.507-1.36 8.626-.17.9-.5 1.2-.82 1.23-.7.06-1.229-.46-1.899-.9-1.06-.69-1.649-1.12-2.678-1.8-1.19-.779-.42-1.209.26-1.909.18-.18 3.248-2.978 3.308-3.228.01-.03.01-.15-.06-.21-.07-.06-.17-.04-.25-.02-.11.02-1.79 1.14-5.058 3.348-.48.33-.91.49-1.3.48-.43-.01-1.249-.24-1.868-.44-.75-.24-1.35-.37-1.3-.79.03-.22.33-.439.89-.669z'
          clipRule='evenodd'
        ></path>
      </g>
      <defs>
        <linearGradient
          id='paint0_linear_2132_4546'
          x1='11.995'
          x2='11.995'
          y1='0'
          y2='23.82'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#2AABEE'></stop>
          <stop offset='1' stopColor='#229ED9'></stop>
        </linearGradient>
        <clipPath id='clip0_2132_4546'>
          <path fill='#fff' d='M0 0H24V24H0z'></path>
        </clipPath>
      </defs>
    </svg>
  );
};
