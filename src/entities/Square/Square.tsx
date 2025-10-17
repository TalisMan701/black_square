import React, {FC, useState} from 'react';
import classes from './Square.module.scss';
import {SquareProps} from './Square.types';
import cx from 'classnames';

interface Coordinates {
  x: number;
  y: number;
}

interface IFloatingText extends Coordinates {
  id: number;
}

export const Square: FC<SquareProps> = ({className, disabledTouch = false}) => {
  const [floatingTexts, setFloatingText] = useState<IFloatingText[]>([]);
  const [nextId, setNextId] = useState<number>(0);

  const [isPressed, setIsPressed] = useState(false);
  const [mousePosition, setMousePosition] = useState<Coordinates>({x: 0, y: 0});

  const handlerClickSquare = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabledTouch) return;
    const {clientX: x, clientY: y} = event;
    const newText: IFloatingText = {id: nextId, x, y};
    setFloatingText((prev) => [...prev, newText]);
    setNextId((prev) => prev + 1);

    setTimeout(() => {
      setFloatingText((prev) => prev.filter((text) => text.id !== newText.id));
    }, 2000);

    setIsPressed(true);
    const rect = event.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: event.clientX - rect.left - rect.width / 2,
      y: event.clientY - rect.top - rect.height / 2,
    });

    setTimeout(() => {
      setIsPressed(false);
    }, 100);
  };

  return (
    <>
      <div
        className={cx(classes.square, className)}
        onClick={handlerClickSquare}
        style={{
          transform: !isPressed
            ? 'rotateX(0deg) rotateY(0deg)'
            : `rotateX(${-mousePosition.y / 7}deg) rotateY(${mousePosition.x / 7}deg)`,
        }}
      ></div>
      {floatingTexts.map((text) => (
        <span key={text.id} className={classes.floatingText} style={{top: text.y, left: text.x}}>
          ?
        </span>
      ))}
    </>
  );
};
