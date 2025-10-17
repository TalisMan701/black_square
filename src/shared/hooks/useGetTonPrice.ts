import {useEffect, useState} from 'react';

export function useGetTonPrice() {
  const [price, setPrice] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  async function getTonPrice() {
    const response = await fetch('https://api.coingecko.com/api/v3/coins/the-open-network');
    const data = await response.json();
    return data.market_data.current_price.usd;
  }

  useEffect(() => {
    getTonPrice()
      .then((_price) => {
        setPrice(_price);
      })
      .catch((e) => {
        console.log(e);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return {price, isLoading};
}
