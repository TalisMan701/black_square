import React, {FC, useEffect, useRef, useState} from 'react';
import classes from './LanguageSwitch.module.scss';
import {LanguageSwitchTypes} from './LanguageSwitch.types.ts';
import cx from 'classnames';
import {useTranslation} from 'react-i18next';
import {LOCALES, LOCALES_OBJ} from '~shared/config/constants.ts';
import {useOnClickOutside} from 'usehooks-ts';
import getLocaleIcon from '~shared/utils/getLocaleIcon.tsx';
import {motion, AnimatePresence} from 'framer-motion';

export const LanguageSwitch: FC<LanguageSwitchTypes> = ({className, direction = 'down'}) => {
  const {i18n} = useTranslation();
  const [activeLocale, setActiveLocale] = useState<string>(i18n?.language || 'en');
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
  const refWrapper = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (i18n) {
      setActiveLocale(i18n.language);
    }
  }, [i18n]);

  const handleClickOutside = () => {
    setIsOpenMenu(false);
  };

  useOnClickOutside(refWrapper, handleClickOutside);

  return (
    <div ref={refWrapper} className={cx(classes.wrapper, className)}>
      <AnimatePresence>
        {!isOpenMenu && (
          <motion.div
            initial={{opacity: 0, y: direction === 'top' ? 15 : -15}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: direction === 'top' ? -15 : 15}}
            className={classes.item}
            onClick={() => setIsOpenMenu(true)}
          >
            <img src={getLocaleIcon(activeLocale)} alt='locale' className={classes.icon} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isOpenMenu && (
          <motion.div
            initial={{opacity: 0, y: direction === 'top' ? 15 : -15, x: '-50%'}}
            animate={{opacity: 1, y: 0, x: '-50%'}}
            exit={{opacity: 0, y: direction === 'top' ? -15 : 15, x: '-50%'}}
            className={cx(classes.menu, direction === 'top' && classes['menu--top'])}
          >
            {Object.keys(LOCALES_OBJ).map((_locale) => (
              <div
                key={_locale}
                className={cx(classes.item, _locale === activeLocale && classes['item--active'])}
                onClick={() => {
                  i18n.changeLanguage(_locale);
                  setActiveLocale(_locale);
                  setIsOpenMenu(false);
                }}
              >
                <img src={getLocaleIcon(_locale)} alt='locale' className={classes.icon} />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
