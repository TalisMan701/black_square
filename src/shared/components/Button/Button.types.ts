import {AnchorHTMLAttributes, ButtonHTMLAttributes, Ref} from 'react';

export type VariantButton =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'primary-purple'
  | 'primary-red';
export type SizeButton = 'large' | 'medium' | 'small' | 'xsmall';

export interface ILinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tag?: 'a' | 'link';
  href?: string;
}

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tag?: 'button';
  customRef?: Ref<HTMLButtonElement> | null;
  diffTimeToClick?: number;
  withoutDiffTime?: boolean;
}

export type ButtonProps = {
  className?: string;
  variant?: VariantButton;
  size?: SizeButton;
  disabled?: boolean;
} & (ILinkProps | IButtonProps);
