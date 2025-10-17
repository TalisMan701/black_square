export interface AnimatedCounterPulseProps {
  animate?: boolean;
  className?: string;
  index?: number;
  intervalTime?: number;
  score: number;
  handleEndTimer?: (index?: number) => void;
}
