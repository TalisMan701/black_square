import React from 'react';
import {useCoins} from '~shared/Contexts/CoinsContext/CoinsContext.tsx';
import Coin from '~shared/Contexts/CoinsContext/components/Coin/Coin.tsx';

const CoinsContainer: React.FC = () => {
  const {coins, handleAnimationComplete} = useCoins();

  return (
    <div id='coins-container' style={{position: 'absolute', top: 0, left: 0, zIndex: 1002}}>
      {coins.map((coin) => (
        <Coin
          key={coin.id}
          initialX={coin.initialX}
          initialY={coin.initialY}
          targetX={coin.targetX}
          targetY={coin.targetY}
          onAnimationComplete={() => handleAnimationComplete(coin.id)}
          type={coin.type}
        />
      ))}
    </div>
  );
};

export default CoinsContainer;
