import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const ListMenuIcon: FC<IIcon> = ({width = 30, height = 30, className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 30 30'
    >
      <g clipPath='url(#clip0_255_2777)'>
        <path
          fill='url(#paint0_linear_255_2777)'
          d='M30.5 15c-.088 5.016-.973 9.053-3.498 11.502-2.45 2.525-6.486 3.41-11.502 3.498-5.016-.088-9.053-.973-11.502-3.498C1.473 24.052.588 20.016.5 15c.088-5.016.973-9.053 3.498-11.502C6.448.973 10.484.088 15.5 0c5.016.088 9.053.973 11.502 3.498C29.527 5.948 30.412 9.984 30.5 15z'
        ></path>
        <path
          fill='url(#paint1_radial_255_2777)'
          d='M30.5 15c-.088 5.016-.973 9.053-3.498 11.502-2.45 2.525-6.486 3.41-11.502 3.498-5.016-.088-9.053-.973-11.502-3.498C1.473 24.052.588 20.016.5 15c.088-5.016.973-9.053 3.498-11.502C6.448.973 10.484.088 15.5 0c5.016.088 9.053.973 11.502 3.498C29.527 5.948 30.412 9.984 30.5 15z'
        ></path>
        <path
          fill='url(#paint2_radial_255_2777)'
          d='M17.54 5.549c-5.345 0-9.675 5.244-9.675 11.713 0 6.468 4.33 11.713 9.674 11.713 5.344 0 9.674-5.245 9.674-11.713 0-6.469-4.33-11.713-9.674-11.713z'
        ></path>
        <path
          fill='#fff'
          d='M21.113 5.549H9.805A1.936 1.936 0 007.87 7.482v16.465c0 .246.2.446.445.446h12.528c.246 0 .445-.2.445-.446V5.725c-.006-.094-.082-.176-.176-.176z'
        ></path>
        <path
          fill='url(#paint3_radial_255_2777)'
          d='M21.283 5.725V9.89c-1.336.351-2.93.556-4.64.556-4.706 0-8.52-1.547-8.52-3.45 0-.27.076-.534.223-.786a1.936 1.936 0 011.459-.662h11.308c.094 0 .17.082.17.176z'
        ></path>
        <path
          fill='#fff'
          d='M23.129 7.09v.633a.42.42 0 01-.422.422H11.416a.195.195 0 01-.193-.194v-.556c0-.891-.61-1.635-1.43-1.846h11.8c.85 0 1.536.691 1.536 1.54z'
        ></path>
        <path
          fill='url(#paint4_linear_255_2777)'
          d='M14.803 18.727H9.699a.374.374 0 01-.375-.375c0-.211.17-.375.375-.375h5.104c.205 0 .375.17.375.375s-.17.375-.375.375zm2.601-2.127H9.7a.378.378 0 01-.375-.375c0-.206.17-.375.375-.375h7.705c.205 0 .375.17.375.375s-.17.375-.375.375zm2.051-2.127H9.7a.378.378 0 01-.375-.375c0-.205.17-.375.375-.375h9.756c.205 0 .375.17.375.375a.374.374 0 01-.375.375z'
        ></path>
      </g>
      <defs>
        <linearGradient
          id='paint0_linear_255_2777'
          x1='0.5'
          x2='30.5'
          y1='0'
          y2='0'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#D4BDFF'></stop>
          <stop offset='1' stopColor='#8655FF'></stop>
        </linearGradient>
        <radialGradient
          id='paint1_radial_255_2777'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='translate(2.67 2.642) scale(18.7601)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#E9E0FF'></stop>
          <stop offset='0.556' stopColor='#DCCAFF' stopOpacity='0.444'></stop>
          <stop offset='1' stopColor='#D4BDFF' stopOpacity='0'></stop>
        </radialGradient>
        <radialGradient
          id='paint2_radial_255_2777'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='matrix(9.14561 0 0 11.0845 17.586 17.396)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#6A47D6'></stop>
          <stop offset='0.305' stopColor='#6D48DA' stopOpacity='0.695'></stop>
          <stop offset='0.632' stopColor='#764DE7' stopOpacity='0.368'></stop>
          <stop offset='0.968' stopColor='#8454FD' stopOpacity='0.032'></stop>
          <stop offset='1' stopColor='#8655FF' stopOpacity='0'></stop>
        </radialGradient>
        <radialGradient
          id='paint3_radial_255_2777'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='matrix(8.57367 0 0 3.66096 16.625 6.716)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#CBBAFF'></stop>
          <stop offset='0.213' stopColor='#D0C0FF' stopOpacity='0.787'></stop>
          <stop offset='0.502' stopColor='#DDD1FF' stopOpacity='0.498'></stop>
          <stop offset='0.833' stopColor='#F2EEFF' stopOpacity='0.167'></stop>
          <stop offset='1' stopColor='#fff' stopOpacity='0'></stop>
        </radialGradient>
        <linearGradient
          id='paint4_linear_255_2777'
          x1='9.324'
          x2='19.83'
          y1='13.723'
          y2='13.723'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#D4BDFF'></stop>
          <stop offset='1' stopColor='#8655FF'></stop>
        </linearGradient>
        <clipPath id='clip0_255_2777'>
          <path fill='#fff' d='M0 0H30V30H0z' transform='translate(.5)'></path>
        </clipPath>
      </defs>
    </svg>
  );
};
