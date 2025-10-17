import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const InfoIcon: FC<IIcon> = ({width = 24, height = 24, fill = '#FFFFFF', className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 24 24'
    >
      <g clipPath='url(#clip0_2310_8014)'>
        <path
          d='M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z'
          fill='url(#paint0_linear_2310_8014)'
        />
        <path
          d='M12 2.85938C6.96562 2.85938 2.85938 6.96558 2.85938 12C2.85938 17.0344 6.96562 21.1406 12 21.1406C17.0344 21.1406 21.1406 17.0344 21.1406 12C21.1406 6.96562 17.0344 2.85938 12 2.85938ZM14.1094 17.625C14.1094 18.0188 13.8 18.3281 13.4062 18.3281H10.5938C10.2 18.3281 9.89062 18.0188 9.89062 17.625V12C9.89062 11.6062 10.2 11.2969 10.5938 11.2969H13.4062C13.8 11.2969 14.1094 11.6062 14.1094 12V17.625ZM12 9.89062C10.8328 9.89062 9.89062 8.94848 9.89062 7.78125C9.89062 6.61402 10.8328 5.67188 12 5.67188C13.1672 5.67188 14.1094 6.61402 14.1094 7.78125C14.1094 8.94848 13.1672 9.89062 12 9.89062Z'
          fill='url(#paint1_linear_2310_8014)'
        />
      </g>
      <defs>
        <linearGradient
          id='paint0_linear_2310_8014'
          x1='12'
          y1='24'
          x2='12'
          y2='0'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#00B59C' />
          <stop offset='1' stopColor='#9CFFAC' />
        </linearGradient>
        <linearGradient
          id='paint1_linear_2310_8014'
          x1='12'
          y1='21.1406'
          x2='12'
          y2='2.85938'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#C3FFE8' />
          <stop offset='0.997' stopColor='#F0FFF4' />
        </linearGradient>
        <clipPath id='clip0_2310_8014'>
          <rect width='24' height='24' fill='white' />
        </clipPath>
      </defs>
    </svg>
  );
};
