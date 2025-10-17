import React, {FC, ReactNode} from 'react';
import classes from './AnimatedText.module.scss';
import {AnimatedTextProps} from './AnimatedText.types';
import cx from 'classnames';
import {motion} from 'framer-motion';

const Wrapper = (props: {children: ReactNode}) => {
  // We'll do this to prevent wrapping of words using CSS
  return <span className={classes.wordWrapper}>{props.children}</span>;
};

interface ITagMap {
  paragraph: 'p';
  heading1: 'h1';
  heading2: 'h2';
}

// Map API "type" vaules to JSX tag names
const tagMap: ITagMap = {
  paragraph: 'p',
  heading1: 'h1',
  heading2: 'h2',
};

export const AnimatedText: FC<AnimatedTextProps> = ({className, text, type, loop = false}) => {
  const item = {
    hidden: {
      y: '200%',
      color: '#FFFFFF',
      transition: {
        ease: [0.455, 0.03, 0.515, 0.955],
        duration: 0.85,
        repeat: loop ? Infinity : 1,
        repeatDelay: 2,
      },
    },
    visible: {
      y: 0,
      color: '#FFFFFF',
      transition: {
        ease: [0.455, 0.03, 0.515, 0.955],
        duration: 0.75,
        repeat: loop ? Infinity : 1,
        repeatDelay: 2,
      },
    },
  };

  //  Split each word of props.text into an array
  const splitWords = text.split(' ');

  // Create storage array
  const words: any[] = [];

  // Push each word into words array
  for (const [, item] of splitWords.entries()) {
    words.push(item.split(''));
  }

  // Add a space ("\u00A0") to the end of each word
  words.map((word) => {
    return word.push('\u00A0');
  });

  // Get the tag name from tagMap
  const Tag = tagMap[type];

  const container = {
    visible: {
      transition: {
        staggerChildren: 0.025,
      },
    },
  };

  return (
    <motion.div
      className={classes.container}
      initial='hidden'
      animate={'visible'}
      variants={container}
    >
      <Tag className={cx(className, classes.text)}>
        {words.map((word, index) => {
          return (
            // Wrap each word in the Wrapper component
            <Wrapper key={index}>
              {words[index].flat().map((element: any, index: number) => {
                return (
                  <span
                    style={{
                      overflow: 'hidden',
                      display: 'inline-block',
                    }}
                    key={index}
                  >
                    <motion.span style={{display: 'inline-block'}} variants={item}>
                      {element}
                    </motion.span>
                  </span>
                );
              })}
            </Wrapper>
          );
        })}
      </Tag>
    </motion.div>
  );
};
