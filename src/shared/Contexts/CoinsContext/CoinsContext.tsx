import React, {createContext, useState, useContext, ReactNode} from 'react';
import {ICoin} from '~shared/Contexts/CoinsContext/types/ICoin.ts';
import {getRandomInt} from '~shared/utils/getRandomInt.ts';

interface CoinsContextProps {
  coins: ICoin[];
  goCoinsAnimation: (x: number, y: number, targetElementId: string, type?: string) => void;
  handleAnimationComplete: (id: number) => void;
}

const CoinsContext = createContext<CoinsContextProps | undefined>(undefined);

export const CoinsProvider = ({children}: {children: ReactNode}) => {
  const [coins, setCoins] = useState<ICoin[]>([]);

  const goCoinsAnimation = (
    x: number,
    y: number,
    targetElementId: string,
    type: string = 'BODY',
  ) => {
    const targetElement = document.getElementById(targetElementId);
    const rect = targetElement ? targetElement.getBoundingClientRect() : null;
    const targetX = rect ? rect.left + rect.width / 2 : 0;
    const targetY = rect
      ? rect.top + rect.height / 2 - (targetElementId === 'nav-wallet' ? 100 : 0)
      : -window.innerHeight / 2;
    console.log(x, y, ':', targetX, targetY);

    const newCoins = Array.from({length: 10}, (_, i) => ({
      id: i + Date.now(),
      initialX: x + getRandomInt(-25, 25),
      initialY: y + getRandomInt(-25, 25),
      targetX,
      targetY,
      type,
    }));
    setCoins((prev) => [...prev, ...newCoins]);
  };

  const handleAnimationComplete = (id: number) => {
    setCoins((prevCoins) => prevCoins.filter((coin) => coin.id !== id));
  };

  return (
    <CoinsContext.Provider value={{coins, goCoinsAnimation, handleAnimationComplete}}>
      {children}
    </CoinsContext.Provider>
  );
};

export const useCoins = (): CoinsContextProps => {
  const context = useContext(CoinsContext);
  if (!context) {
    throw new Error('useCoins must be used within a CoinsProvider');
  }
  return context;
};
