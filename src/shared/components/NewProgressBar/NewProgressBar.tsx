import React, {FC, useLayoutEffect, useRef, useState} from 'react';
import classes from './NewProgressBar.module.scss';
import {NewProgressBarProps} from './NewProgressBar.types.ts';
import cx from 'classnames';

export const NewProgressBar: FC<NewProgressBarProps> = ({className, progress, margin = 3}) => {
  const refWrapper = useRef<HTMLDivElement | null>(null);
  const [widthRect, setWidthRect] = useState(0);
  const [countRect, setCountRect] = useState(0);

  const isActive = (index: number) => {
    if (countRect === 0) return false;
    const countRectActive = Math.round((progress * countRect) / 100);

    return index + 1 <= countRectActive;
  };

  useLayoutEffect(() => {
    if (refWrapper.current) {
      const width = refWrapper.current.offsetWidth;
      const height = refWrapper.current.offsetHeight;

      const widthOneRect = height / 2;
      const widthOneRectWithMargin = height / 2 + margin;

      setWidthRect(widthOneRect);
      setCountRect(Math.floor(width / widthOneRectWithMargin));
    }
  }, []);

  return (
    <div ref={refWrapper} className={cx(className, classes.wrapper)}>
      {new Array(countRect).fill(0).map((value, index) => {
        return (
          <div
            style={{width: widthRect}}
            className={cx(classes.rect, isActive(index) && classes['rect-active'])}
            key={index}
          />
        );
      })}
    </div>
  );
};
