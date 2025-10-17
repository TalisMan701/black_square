import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const GamesMenuIcon: FC<IIcon> = ({
  width = 24,
  height = 24,
  fill = '#FFFFFF',
  className,
}) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      className={className}
      fill='none'
      viewBox='0 0 24 24'
    >
      <g clipPath='url(#clip0_2207_4827)'>
        <path
          fill={fill}
          d='M24 17.052c-.056-3.131-.426-6.297-1.033-9.493-.494-2.22-2.271-4.199-5.111-4.343-2.097-.087-2.503 1.108-4.878 1.085-.65-.004-1.3-.004-1.952 0-2.376.023-2.782-1.172-4.878-1.085-2.84.144-4.673 2.117-5.113 4.343C.428 10.755.058 13.92.002 17.052c-.014 2.18 2.139 3.63 3.56 3.73 2.743.207 4.922-4.631 6.583-4.632 1.238.007 2.476.008 3.714 0 1.66 0 3.839 4.84 6.584 4.632 1.42-.1 3.628-1.56 3.557-3.73zm-15.05-6.11H7.67v1.28a.978.978 0 01-1.955 0v-1.28h-1.28a.978.978 0 010-1.955h1.28v-1.28a.978.978 0 011.956 0v1.28h1.28a.978.978 0 010 1.956zm7.902 2.258a1.386 1.386 0 11-.073-2.772 1.386 1.386 0 01.073 2.771zm2.309-3.697a1.388 1.388 0 11-.075-2.774 1.388 1.388 0 01.075 2.774z'
        ></path>
      </g>
      <defs>
        <clipPath id='clip0_2207_4827'>
          <path fill={fill} d='M0 0H24V24H0z'></path>
        </clipPath>
      </defs>
    </svg>
  );
};
