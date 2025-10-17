export interface IndicatorProps {
  className?: string;
  stage: number;
  setStage: (value: ((prevState: number) => number) | number) => void;
}
