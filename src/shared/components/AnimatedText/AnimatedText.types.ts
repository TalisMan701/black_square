export interface AnimatedTextProps {
  className?: string;
  text: string;
  type: 'paragraph' | 'heading1' | 'heading2';
  loop?: boolean;
}
