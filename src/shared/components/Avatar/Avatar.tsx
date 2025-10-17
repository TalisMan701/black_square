import React, {FC} from 'react';
import classes from './Avatar.module.scss';
import {AvatarProps} from './Avatar.types';
import cx from 'classnames';

export const Avatar: FC<AvatarProps> = ({className, url, size = 'l', form = 'circle'}) => {
  return (
    <img
      src={url ?? ""}
      alt='avatar'
      className={cx(className, classes.img, classes[`img-${size}`], classes[`img-${form}`])}
    />
  );
};
