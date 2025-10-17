import React, {CSSProperties, ReactNode} from 'react';

export interface CardProps {
  className?: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  style?: CSSProperties;
  withAnimationTap?: boolean;
}
