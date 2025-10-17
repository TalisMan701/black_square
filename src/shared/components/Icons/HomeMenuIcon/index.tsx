import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const HomeMenuIcon: FC<IIcon> = ({width = 30, height = 30, className}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 30 30'
    >
      <path
        fill='url(#paint0_linear_2053_1834)'
        d='M29.941 14.97c-.09 5.009-.97 9.036-3.49 11.48-2.445 2.522-6.472 3.401-11.48 3.491-5.008-.09-9.036-.97-11.48-3.49C.97 24.005.091 19.978 0 14.97.09 9.963.97 5.935 3.491 3.49 5.935.97 9.963.091 14.971 0c5.008.09 9.035.97 11.48 3.491 2.52 2.444 3.4 6.472 3.49 11.48z'
      ></path>
      <path
        fill='url(#paint1_radial_2053_1834)'
        d='M29.941 14.97c-.09 5.009-.97 9.036-3.49 11.48-2.445 2.522-6.472 3.401-11.48 3.491-5.008-.09-9.036-.97-11.48-3.49C.97 24.005.091 19.978 0 14.97.09 9.963.97 5.935 3.491 3.49 5.935.97 9.963.091 14.971 0c5.008.09 9.035.97 11.48 3.491 2.52 2.444 3.4 6.472 3.49 11.48z'
      ></path>
      <path
        fill='url(#paint2_radial_2053_1834)'
        fillOpacity='0.8'
        d='M17.644 30.18c4.222 1.005 8.73-2.738 10.068-8.36 1.338-5.623-1-10.995-5.221-12-4.222-1.005-8.73 2.738-10.068 8.36-1.338 5.623 1 10.995 5.221 12z'
      ></path>
      <path
        fill='#fff'
        d='M25.537 12.982L15.973 4.36a1.449 1.449 0 00-1.913 0l-9.597 8.62c-.583.514-.616 1.41-.097 1.988.292.288.681.448 1.038.448.356 0 .68-.128.972-.352L15 7.309l8.624 7.756c.583.513 1.491.48 2.01-.096.519-.577.486-1.474-.097-1.987zM7.414 15.417V24.2c0 .32.227.545.389.64.194.097.389.161.616.161H21.58c.227 0 .422-.032.616-.16a.711.711 0 00.39-.641v-8.782L15 8.591l-7.586 6.826zm4.474-.705h6.224v4.295h-6.224v-4.295zm-5.9-9.582l5.835.192-5.48 5.192-.356-5.384z'
      ></path>
      <defs>
        <linearGradient
          id='paint0_linear_2053_1834'
          x1='3.394'
          x2='26.44'
          y1='3.394'
          y2='26.44'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FF8C8D'></stop>
          <stop offset='0.291' stopColor='#FF7A7B'></stop>
          <stop offset='0.875' stopColor='#FF4B4B'></stop>
          <stop offset='1' stopColor='#FF4040'></stop>
        </linearGradient>
        <radialGradient
          id='paint1_radial_2053_1834'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='translate(2.166 2.637) scale(18.7235)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FFC2C2'></stop>
          <stop offset='1' stopColor='#FFC2C2' stopOpacity='0'></stop>
        </radialGradient>
        <radialGradient
          id='paint2_radial_2053_1834'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='matrix(7.64577 1.81994 -2.42324 10.18027 20.072 20)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#821818'></stop>
          <stop offset='0.387' stopColor='#B42828' stopOpacity='0.613'></stop>
          <stop offset='1' stopColor='#FF4040' stopOpacity='0'></stop>
        </radialGradient>
      </defs>
    </svg>
  );
};
