import React from 'react';
import PropTypes from 'prop-types';
import { FiArrowLeft, FiX } from 'react-icons/fi';
import Button from './button';

const SlideArrow = ({ position, setActiveSidebar }) => (
  <Button
    type="icon"
    className="slide-arrow"
    text={position === 'left' ? <FiArrowLeft size={16} /> : <FiX size={16} color='white' />}
    ariaLabel={`Close ${position} sidebar`}
    onClick={() => setActiveSidebar('')}
  />
);

SlideArrow.propTypes = {
  position: PropTypes.string.isRequired,
  setActiveSidebar: PropTypes.func.isRequired,
};

export default SlideArrow;
