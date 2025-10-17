import React, {FC, useEffect, useRef, useState} from 'react';
import classes from './MatixWall.module.scss';
import {MatixWallProps} from './MatixWall.types';
import cx from 'classnames';

interface WordInMatrix {
  x: number;
  word: string | null;
  currentChar: number;
}

export const MatixWall: FC<MatixWallProps> = ({className}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cols = useRef<number>(0);
  const ypos = useRef<number[]>([]);
  const _ctx = useRef<CanvasRenderingContext2D | null>(null);
  const wordsInMatrix = useRef<WordInMatrix[]>([]);

  function generateRandomCharacter() {
    // Генерируем случайное число от 33 до 126
    const randomCharCode = Math.floor(Math.random() * (126 - 33 + 1)) + 33;
    return String.fromCharCode(randomCharCode);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const handleResize = () => {
      if (canvas) {
        const w = (canvas.width = window.innerWidth);
        const h = (canvas.height = window.innerHeight);
        cols.current = Math.floor(w / 20) + 1;
        ypos.current = Array(cols.current).fill(0);
        wordsInMatrix.current = Array(cols.current).fill({x: 0, word: null, currentChar: 0});
        _ctx.current = canvas.getContext('2d');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const matrix = () => {
      const ctx = _ctx.current;
      if (ctx && canvas) {
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#9d9d9d';
        ctx.font = '20px Odibee Sans';

        ypos.current.forEach((y, ind) => {
          const wordProbability = 0.2; // 20% шанс

          let text;

          // Получаем текущее состояние слова в колонке
          const wordInMatrix = wordsInMatrix.current[ind];

          // Если есть слово
          if (wordInMatrix.word) {
            // Если все символы слова уже отображены
            if (wordInMatrix.currentChar >= wordInMatrix.word.length) {
              // Сбрасываем слово и переходим к случайным символам
              wordInMatrix.word = null;
              wordInMatrix.currentChar = 0;
              text = generateRandomCharacter();
              ctx.fillStyle = '#9d9d9d';
            } else {
              // Отображаем следующий символ слова
              text = wordInMatrix.word[wordInMatrix.currentChar];
              wordInMatrix.currentChar++;
              ctx.fillStyle = '#c5c5c5';
            }
          } else {
            // Если нет слова, проверяем вероятность появления нового
            if (Math.random() < wordProbability) {
              // Выбираем случайное слово
              const words = ['25.12.2024?¿', '?probably¿nothin?', 'not', 'ton'];
              const word = words[Math.floor(Math.random() * words.length)];

              // Записываем слово и начинаем отображать его с первого символа
              wordInMatrix.word = word;
              wordInMatrix.currentChar = 0;
              text = wordInMatrix.word[wordInMatrix.currentChar];
              wordInMatrix.currentChar++;
              ctx.fillStyle = '#c5c5c5';
            } else {
              // Отображаем случайный символ
              text = generateRandomCharacter();
              ctx.fillStyle = '#9d9d9d';
            }
          }

          // Обновляем состояние слова в массиве
          wordsInMatrix.current[ind] = {...wordInMatrix};

          // Отрисовываем текст
          const x = ind * 20;
          ctx.fillText(text, x, y);

          // Обновляем позицию символа
          if (y > 100 + Math.random() * 10000) {
            ypos.current[ind] = 0;
          } else {
            ypos.current[ind] = y + 20;
          }
        });
      } else {
        if (canvas) {
          _ctx.current = canvas.getContext('2d');
        }
      }
    };

    const interval = setInterval(matrix, 50);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className={cx(className, classes.wrapper)}>
      <canvas ref={canvasRef} />
    </div>
  );
};
