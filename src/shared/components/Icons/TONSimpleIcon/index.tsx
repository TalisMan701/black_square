import React, {FC} from 'react';
import {IIcon} from '~shared/components/Icons/types/IIcon';

export const TONSimpleIcon: FC<IIcon> = ({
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
      <path
        fill={fill}
        d='M7.08 8.93c-.1.17-.1.38 0 .53.1.15 4.27 7.56 4.27 7.56V8.65H7.56c-.21 0-.38.1-.48.28zm9.36-.28h-3.79v8.37l4.27-7.56c.1-.15.1-.36 0-.54a.538.538 0 00-.48-.27z'
      ></path>
      <path
        fill={fill}
        d='M12 1.5c-6.08 0-11 4.92-11 11s4.92 11 11 11 11-4.92 11-11-4.92-11-11-11zm6.05 8.61l-5.31 9.4a.87.87 0 01-.74.44c-.3 0-.58-.17-.74-.43l-5.31-9.41c-.33-.58-.32-1.28.01-1.85.34-.57.94-.91 1.6-.91h8.88c.66 0 1.26.34 1.6.91a1.878 1.878 0 01.01 1.85z'
      ></path>
    </svg>
  );
};
