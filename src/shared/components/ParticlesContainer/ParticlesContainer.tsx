import React, {FC, useEffect, useMemo, useState} from 'react';
import classes from './ParticlesContainer.module.scss';
import {ParticlesContainerProps} from './ParticlesContainer.types';
import Particles, {initParticlesEngine} from '@tsparticles/react';
import {type Container, type ISourceOptions} from '@tsparticles/engine';
import {loadSlim} from '@tsparticles/slim';

const ParticlesContainer: FC<ParticlesContainerProps> = ({className}) => {
  const [init, setInit] = useState<boolean>(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {
    console.log(container);
  };

  const options: ISourceOptions = useMemo(
    () => ({
      particles: {
        links: {
          enable: true,
          distance: 200,
          color: 'random',
          opacity: 0.2,
          width: 2,
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: false,
          straight: false,
          out_mode: 'out',
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200,
          },
        },
        collisions: {
          mode: 'bounce',
        },
        polygon: {
          enable: true,
          type: 'outside',
          move: {
            radius: 10,
          },
        },
        number: {
          value: 25,
        },
        color: {
          value: 'rgb(227,224,255)',
        },
        opacity: {
          value: 0.5,
        },
        size: {
          value: 8,
        },
      },
    }),
    [],
  );

  if (init) {
    return <Particles id='tsparticles' particlesLoaded={particlesLoaded} options={options} />;
  }

  return <></>;
};

export const ParticlesContainerMemo = React.memo(ParticlesContainer);
