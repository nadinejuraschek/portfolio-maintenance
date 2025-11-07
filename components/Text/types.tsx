import { ReactNode } from 'react';

export interface TextProps {
  className?: string;
  children?: ReactNode;
  color?: string;
  html?: string | ReactNode;
  size?: FontSizeType;
  weight?: FontWeightType;
}

export type FontSizeType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export type FontWeightType = 'regular' | 'medium' | 'bold';
