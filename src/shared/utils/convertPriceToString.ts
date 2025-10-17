export const convertPriceToString = (price: number | string, rounded: boolean = false) => {
  if (rounded) {
    return Math.floor(Number(price)).toLocaleString('ru-RU');
  }
  return Number(price).toLocaleString('ru-RU');
};
