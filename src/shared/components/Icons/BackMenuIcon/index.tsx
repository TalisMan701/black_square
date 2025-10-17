import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const BackMenuIcon: FC<IIcon> = ({width = 30, height = 30, className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 30 30'
    >
      <g clipPath='url(#clip0_255_2840)'>
        <path
          fill='url(#paint0_linear_255_2840)'
          d='M30.47 15c-.09 5.008-.969 9.036-3.49 11.48-2.444 2.521-6.472 3.4-11.48 3.49-5.008-.09-9.036-.969-11.48-3.49C1.5 24.036.62 20.008.53 15c.09-5.008.969-9.036 3.49-11.48C6.464 1 10.492.12 15.5.03c5.008.09 9.036.969 11.48 3.49C29.5 5.964 30.38 9.992 30.47 15z'
        ></path>
        <path
          fill='url(#paint1_radial_255_2840)'
          d='M30.47 15c-.09 5.008-.969 9.036-3.49 11.48-2.444 2.521-6.472 3.4-11.48 3.49-5.008-.09-9.036-.969-11.48-3.49C1.5 24.036.62 20.008.53 15c.09-5.008.969-9.036 3.49-11.48C6.464 1 10.492.12 15.5.03c5.008.09 9.036.969 11.48 3.49C29.5 5.964 30.38 9.992 30.47 15z'
        ></path>
        <path
          fill='url(#paint2_radial_255_2840)'
          d='M22.236 23.236c-3.584 3.584-9.281 3.697-12.725.254-3.444-3.444-3.331-9.142.253-12.726 3.585-3.584 9.281-3.697 12.726-.253 3.444 3.443 3.33 9.141-.254 12.725z'
        ></path>
        <path
          fill='#fff'
          d='M24.432 21.018c-.108-.51-.233-1.016-.315-1.53-.684-4.229-4.166-7.52-8.366-7.988-.194-.022-.252-.088-.248-.274.01-.418-.003-2 .005-2.374.008-.408-.13-.737-.505-.92-.396-.195-.748-.085-1.068.196-2.334 2.045-4.672 4.085-7.003 6.132-.528.464-.522 1.022.013 1.491 2.321 2.036 4.648 4.067 6.97 6.103.318.278.66.41 1.064.225.4-.185.534-.527.53-.95-.008-.732.007-1.464-.008-2.195-.005-.252.028-.36.328-.36 1.85-.001 3.523.519 4.992 1.652.72.555 1.424 1.132 2.136 1.698.337.268.704.332 1.077.1.369-.23.488-.581.398-1.006z'
        ></path>
        <path
          fill='#fff'
          d='M15.508 8.852c.008-.408-.13-.737-.505-.92-.396-.195-.748-.085-1.068.196-2.334 2.045-4.672 4.085-7.003 6.132-.528.464-.522 1.022.013 1.491 2.321 2.036 4.648 4.067 6.97 6.103.318.278.66.41 1.064.225.4-.185.534-.527.53-.95-.009-.732-.009-11.904-.001-12.277z'
        ></path>
      </g>
      <defs>
        <linearGradient
          id='paint0_linear_255_2840'
          x1='3.923'
          x2='26.97'
          y1='3.423'
          y2='26.47'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FF8C8D'></stop>
          <stop offset='0.291' stopColor='#FF7A7B'></stop>
          <stop offset='0.875' stopColor='#FF4B4B'></stop>
          <stop offset='1' stopColor='#FF4040'></stop>
        </linearGradient>
        <radialGradient
          id='paint1_radial_255_2840'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='translate(2.695 2.666) scale(18.7235)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FFC2C2'></stop>
          <stop offset='1' stopColor='#FFC2C2' stopOpacity='0'></stop>
        </radialGradient>
        <radialGradient
          id='paint2_radial_255_2840'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='matrix(9.00155 0 0 8.9999 16.005 17)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#821818'></stop>
          <stop offset='0.387' stopColor='#B42828' stopOpacity='0.613'></stop>
          <stop offset='1' stopColor='#FF4040' stopOpacity='0'></stop>
        </radialGradient>
        <clipPath id='clip0_255_2840'>
          <path fill='#fff' d='M0 0H30V30H0z' transform='translate(.5)'></path>
        </clipPath>
      </defs>
    </svg>
  );
};
