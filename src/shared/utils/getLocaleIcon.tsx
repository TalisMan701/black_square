import React from 'react';
import RuIcon from '~shared/assets/images/flag/RU.svg';
import ENIcon from '~shared/assets/images/flag/EN.svg';
import DEIcon from '~shared/assets/images/flag/DE.svg';
import ESIcon from '~shared/assets/images/flag/ES.svg';
import UKIcon from '~shared/assets/images/flag/UK.svg';
import UZIcon from '~shared/assets/images/flag/UZ.svg';
import RURoundedIcon from '~shared/assets/images/flag/rounded/RU.svg';
import ENRoundedIcon from '~shared/assets/images/flag/rounded/EN.svg';
import UZRoundedIcon from '~shared/assets/images/flag/rounded/UZ.svg';

const getLocaleIcon = (locale: string): string | undefined => {
  switch (locale) {
    case 'ru':
      return RURoundedIcon;
    case 'en':
      return ENRoundedIcon;
    case 'de':
      return DEIcon;
    case 'sp':
      return ESIcon;
    case 'uk':
      return UKIcon;
    case 'uz':
      return UZRoundedIcon;
    default:
      return undefined;
  }
};

export default getLocaleIcon;
