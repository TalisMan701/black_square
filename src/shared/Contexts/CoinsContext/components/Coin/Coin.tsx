import React from 'react';
import {motion} from 'framer-motion';
import {FCNIcon} from '~shared/components/Icons/FCNIcon';
import {TokenIcon} from '~shared/components/Icons/TokenIcon';
import {PBODYIcon} from '~shared/components/Icons/PBODYIcon';
import {TONIcon} from '~shared/components/Icons/TONIcon';

interface CoinProps {
  initialX: number;
  initialY: number;
  targetX: number;
  targetY: number;
  type?: string;
  onAnimationComplete: () => void;
}

const Coin: React.FC<CoinProps> = ({
  initialX,
  initialY,
  targetX,
  targetY,
  onAnimationComplete,
  type = 'BODY',
}) => {
  const variants = {
    initial: {opacity: 1, x: initialX, y: initialY},
    animate: {opacity: 0, x: targetX, y: targetY, transition: {duration: 1}},
  };

  const getIcon = () => {
    switch (type) {
      case 'WBODY':
        return <TokenIcon width={25} height={25} />;
      case 'BODY':
        return <FCNIcon width={25} height={25} />;
      case 'PBODY':
        return <PBODYIcon width={25} height={25} />;
      case 'TON':
        return <TONIcon width={25} height={25} />;
      case 'DUMBBELL':
        return <FCNIcon width={25} height={25} />;
      default:
        return <FCNIcon width={25} height={25} />;
    }
  };

  return (
    <motion.div
      initial='initial'
      animate='animate'
      variants={variants}
      onAnimationComplete={onAnimationComplete}
      style={{
        width: 25,
        height: 25,
        position: 'fixed',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1002,
      }}
    >
      {getIcon()}
    </motion.div>
  );
};

export default Coin;
