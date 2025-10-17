import React, {useEffect, useState} from 'react';

import cx from 'classnames';

import classes from './Modal.module.scss';
import {ModalProps} from './Modal.types';
import {Portal} from '../Portal';
import {MODAL_PORTAL_ID, shakeAnimation} from '~shared/config/constants';
import {CloseIcon} from '~shared/components/Icons/CloseIcon';
import {Card} from '~shared/components/Card';
import {motion} from 'framer-motion';
import {useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {
  selectShakeDuration,
  selectShakeToggled,
} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';

export const Modal: React.FC<ModalProps> = ({
  isOpen = false,
  children,
  className,
  onClose = () => {},
  width = 'xl',
  isFullWidth = false,
  contentClassName = '',
  bodyClassName = '',
  iconPosition = 'absolute',
  toDown = false,
  closeTop = false,
}) => {
  const [rendered, setIsRendered] = useState(false);
  const [shaking, setIsShaking] = useState(false);

  const shakeToggled = useAppSelector(selectShakeToggled);
  const shakeDuration = useAppSelector(selectShakeDuration);

  useEffect(() => {
    if (rendered && !shaking) {
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
      }, shakeDuration);
    } else {
      setIsRendered(true);
    }
  }, [shakeToggled]);

  useEffect(() => {
    const body = window.document.querySelector('body');
    if (isOpen && !className) {
      body?.classList.add('no-scroll');
    }

    return () => {
      body?.classList.remove('no-scroll');
    };
  }, [isOpen, className]);

  if (!isOpen) {
    return null;
  }

  return (
    <Portal selector={`#${MODAL_PORTAL_ID}`}>
      <motion.div
        animate={shaking ? 'shake' : ''}
        variants={shakeAnimation}
        className={cx(className, classes.wrapper, shaking && classes.filter, {
          [classes.wrapper_open]: isOpen,
          [classes.wrapper_toDown]: toDown,
        })}
      >
        <div className={cx(classes.overlay)} onClick={onClose} role='presentation' />
        <div
          className={cx(
            classes.body,
            bodyClassName,
            {
              [classes[`body_width-${width}`]]: true,
            },

            {
              [classes['body_full-size']]: isFullWidth,
            },
          )}
        >
          <button
            onClick={onClose}
            className={cx(classes.close, classes[`close_position_${iconPosition}`], {
              [classes.close_position_absolute_inTop]: closeTop,
            })}
            type='button'
          >
            <CloseIcon className={cx(classes.icon)} width={20} height={20} fill={'#999999'} />
          </button>
          <Card
            className={cx(
              classes.content,
              shaking && classes.filter,
              {
                [classes['content_full-size']]: isFullWidth,
              },
              contentClassName,
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </Card>
        </div>
      </motion.div>
    </Portal>
  );
};
