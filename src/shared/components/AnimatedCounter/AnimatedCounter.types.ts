export interface AnimatedCounterProps {
  className?: string;
  value: number;
  direction?: 'up' | 'down';
  isFast?: boolean;
  initialValue?: number;
}
