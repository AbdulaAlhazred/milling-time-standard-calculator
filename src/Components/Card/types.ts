import { ReactNode } from 'react';

export interface CardClasses {
  container?: string;
  title?: string;
  content?: string;
}

export interface CardProps {
  title: string;
  children?: ReactNode;
  defaultExpanded?: boolean;
  classes?: CardClasses;
}
