import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const InfoMenuIcon: FC<IIcon> = ({width = 30, height = 30, className}) => {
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
        fill='url(#paint0_linear_2053_1839)'
        d='M29.941 14.97c-.09 5.009-.97 9.036-3.49 11.48-2.445 2.522-6.472 3.401-11.48 3.491-5.008-.09-9.036-.97-11.48-3.49C.97 24.005.091 19.978 0 14.97.09 9.963.97 5.935 3.491 3.49 5.935.97 9.963.091 14.971 0c5.008.09 9.035.97 11.48 3.491 2.52 2.444 3.4 6.472 3.49 11.48z'
      ></path>
      <path
        fill='url(#paint1_radial_2053_1839)'
        d='M29.941 14.97c-.09 5.009-.97 9.036-3.49 11.48-2.445 2.522-6.472 3.401-11.48 3.491-5.008-.09-9.036-.97-11.48-3.49C.97 24.005.091 19.978 0 14.97.09 9.963.97 5.935 3.491 3.49 5.935.97 9.963.091 14.971 0c5.008.09 9.035.97 11.48 3.491 2.52 2.444 3.4 6.472 3.49 11.48z'
      ></path>
      <path
        fill='url(#paint2_radial_2053_1839)'
        fillOpacity='0.79'
        d='M15.848 27.75c3.782.555 7.627-4.312 8.588-10.869.962-6.557-1.325-12.323-5.107-12.877-3.782-.554-7.627 4.312-8.588 10.87-.962 6.556 1.325 12.322 5.107 12.876z'
      ></path>
      <path
        fill='#fff'
        fillOpacity='0.5'
        stroke='#fff'
        strokeLinecap='round'
        strokeOpacity='0.5'
        d='M15.162 24.393a2.028 2.028 0 100-4.057 2.028 2.028 0 000 4.057zM15.517 6.005c-3.82.134-5.67 3.331-5.507 5.434.074 1.006.873 1.85 1.88 1.88a1.945 1.945 0 001.791-1.066c.119-.222.252-.444.415-.637l.03-.03c.163-.177.355-.325.577-.443.222-.119.489-.178.8-.178.414 0 .77.119 1.08.355.311.237.46.548.46.948 0 .355-.134.696-.386.992-.251.296-.577.562-.918.814a14.495 14.495 0 00-1.998 1.806c-1.081 1.155-.267 3.05 1.317 3.05.444 0 .889-.163 1.214-.474.992-.918 2.65-1.88 2.976-2.087 4.486-2.976 3.005-10.6-3.73-10.364z'
      ></path>
      <path
        fill='#fff'
        stroke='#fff'
        strokeLinecap='round'
        d='M14.345 24.017a2.028 2.028 0 100-4.056 2.028 2.028 0 000 4.056zM14.7 5.63c-3.82.133-5.67 3.33-5.507 5.433.074 1.007.873 1.85 1.88 1.88a1.945 1.945 0 001.792-1.066c.118-.222.251-.444.414-.636l.03-.03c.163-.178.355-.326.577-.444.222-.118.489-.178.8-.178.414 0 .77.119 1.08.356.311.236.46.547.46.947 0 .355-.134.696-.386.992-.251.296-.577.563-.918.814a14.49 14.49 0 00-1.998 1.806c-1.08 1.155-.267 3.05 1.317 3.05.445 0 .889-.162 1.214-.473.992-.918 2.65-1.88 2.976-2.088 4.486-2.976 3.006-10.6-3.73-10.363z'
      ></path>
      <defs>
        <linearGradient
          id='paint0_linear_2053_1839'
          x1='0'
          x2='29.941'
          y1='0'
          y2='0'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FBD79C'></stop>
          <stop offset='0.219' stopColor='#FCC680'></stop>
          <stop offset='0.749' stopColor='#FEA140'></stop>
          <stop offset='1' stopColor='#FF9227'></stop>
        </linearGradient>
        <radialGradient
          id='paint1_radial_2053_1839'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='translate(1.807 2.219) scale(21.4928)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FFF9E1'></stop>
          <stop offset='0.273' stopColor='#FEEECB' stopOpacity='0.727'></stop>
          <stop offset='0.744' stopColor='#FCDDA9' stopOpacity='0.256'></stop>
          <stop offset='1' stopColor='#FBD79C' stopOpacity='0'></stop>
        </radialGradient>
        <radialGradient
          id='paint2_radial_2053_1839'
          cx='0'
          cy='0'
          r='1'
          gradientTransform='matrix(6.6931 .9813 -1.78296 12.161 17.589 15.877)'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='#FF7029'></stop>
          <stop offset='0.31' stopColor='#FF652E' stopOpacity='0.69'></stop>
          <stop offset='0.845' stopColor='#FF493B' stopOpacity='0.155'></stop>
          <stop offset='1' stopColor='#FF4040' stopOpacity='0'></stop>
        </radialGradient>
      </defs>
    </svg>
  );
};
