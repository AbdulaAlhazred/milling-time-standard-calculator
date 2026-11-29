import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import clsx from 'clsx';
import { FC } from 'react';
import { ExpandMore } from '../../icons';
import { CardProps } from './types';
import { useStyles } from './useStyles';

export const Card: FC<CardProps> = (props) => {
  const { classes: outerClasses, children, title, defaultExpanded = true } = props;
  const classes = useStyles();

  return (
    <Accordion
      className={clsx(classes.card, outerClasses?.container)}
      defaultExpanded={defaultExpanded}
      disableGutters
    >
      <AccordionSummary
        expandIcon={<ExpandMore />}
        aria-controls="panel-content"
        sx={{
          minHeight: 48,
          px: 2,
          '&.Mui-expanded': {
            minHeight: 48,
            borderBottom: '1px solid #f1f5f9',
          },
        }}
      >
        <span className={clsx(classes.title, outerClasses?.title)}>{title}</span>
      </AccordionSummary>
      <AccordionDetails className={clsx(classes.cardContent, outerClasses?.content)}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
};
