import React, {FC} from 'react';
import classes from './SectionWithBG.module.scss';
import {SectionWithBGProps} from './SectionWithBG.types';
import cx from 'classnames';
import {Container} from '~shared/components/Container';

export const SectionWithBG: FC<SectionWithBGProps> = ({
  className,
  children,
  classNameContainer,
}) => {
  return (
    <section className={cx(className, classes.wrapper)}>
      <Container className={cx(classNameContainer, classes.content)}>{children}</Container>
      <div className={classes.background} />
    </section>
  );
};
