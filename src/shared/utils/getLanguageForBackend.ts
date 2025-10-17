export const getLanguageForBackend = (language: string): string => {
  const ln = language.toLocaleLowerCase();
  switch (ln) {
    case 'ru':
      return 'ru';
    case 'en':
      return 'en';
    case 'uz':
      return 'uz';
    default:
      return '';
  }
};
