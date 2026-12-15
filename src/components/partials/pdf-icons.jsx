import React from 'react';
import PropTypes from 'prop-types';
import {
  Svg, Circle, Path, Line,
} from '@react-pdf/renderer';

// Vector icons drawn with react-pdf primitives so the PDF output does not
// depend on bundled raster images.

const STROKE = '#3d3d3d';
const FACE = '#ffd45c';

const mouths = {
  angry: <Path d="M8 17 Q12 13.5 16 17" stroke={STROKE} strokeWidth={1.5} fill="none" />,
  sad: <Path d="M8 16.5 Q12 13.5 16 16.5" stroke={STROKE} strokeWidth={1.5} fill="none" />,
  neutral: <Line x1="8.5" y1="15.5" x2="15.5" y2="15.5" stroke={STROKE} strokeWidth={1.5} />,
  happy: <Path d="M7.5 13.5 Q12 18.5 16.5 13.5" stroke={STROKE} strokeWidth={1.5} fill="none" />,
};

export const PdfSmiley = ({ mood, size = 24, style = undefined }) => {
  if (mood === 'love') {
    return (
      <Svg viewBox="0 0 24 24" width={size} height={size} style={style}>
        <Path
          d="M12 21 C5 15.5 2 12.5 2 8.5 C2 5.5 4.3 3.5 7 3.5 C9 3.5 10.8 4.6 12 6.3 C13.2 4.6 15 3.5 17 3.5 C19.7 3.5 22 5.5 22 8.5 C22 12.5 19 15.5 12 21 Z"
          fill="#ef4b4b"
        />
      </Svg>
    );
  }

  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} style={style}>
      <Circle cx="12" cy="12" r="10.5" fill={FACE} stroke={STROKE} strokeWidth={1} />
      <Circle cx="8.5" cy="9.5" r="1.25" fill={STROKE} />
      <Circle cx="15.5" cy="9.5" r="1.25" fill={STROKE} />
      {mood === 'angry' && (
        <>
          <Line x1="6.5" y1="6.5" x2="10" y2="8" stroke={STROKE} strokeWidth={1.25} />
          <Line x1="17.5" y1="6.5" x2="14" y2="8" stroke={STROKE} strokeWidth={1.25} />
        </>
      )}
      {mouths[mood] || mouths.neutral}
    </Svg>
  );
};

PdfSmiley.propTypes = {
  mood: PropTypes.oneOf(['angry', 'sad', 'neutral', 'happy', 'love']).isRequired,
  size: PropTypes.number,
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
};

export const PdfStar = ({ size = 14, style = undefined }) => (
  <Svg viewBox="0 0 24 24" width={size} height={size} style={style}>
    <Path
      d="M12 2.5 L14.9 8.6 L21.5 9.4 L16.6 13.9 L17.9 20.5 L12 17.2 L6.1 20.5 L7.4 13.9 L2.5 9.4 L9.1 8.6 Z"
      fill="none"
      stroke={STROKE}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  </Svg>
);

PdfStar.propTypes = {
  size: PropTypes.number,
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
};
