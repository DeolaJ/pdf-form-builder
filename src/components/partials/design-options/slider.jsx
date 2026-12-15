/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import debounce from 'lodash/debounce';
import { toast } from 'react-toastify';

const SliderWrapper = styled.div`
  display: flex;
  align-items: center;

  .customise-slider {
    height: 1px !important;
    border: none !important;
    padding: 0;
    flex-grow: 1;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    border-radius: 5px !important;
    background: #252525;
    outline: none;
    opacity: 1;
    -webkit-transition: opacity .15s ease-in-out;
    transition: opacity .15s ease-in-out;

    @media (min-width: 900px) {

      flex-basis: 70%;
    }
  }

  .range-value {
    padding: 8px;
    background: transparent;
    font-size: 12px;
    line-height: 16px;
    color: #252525;
    margin-left: 3px;   
    width: inherit;
    border: none;
    flex-shrink: 1;
    text-align: center;
    flex-basis: 25%;
    border: 1px solid #C4C4C4;
    box-sizing: border-box;
    border-radius: 1px;
    min-width: 38px;
    -moz-appearance: textfield;

    @media (min-width: 900px) {
      
      flex-basis: 10%;
    }

    @media (max-width: 768px) {

      flex-basis: 5%;
    }

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }

  .customise-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #43359B;
    cursor: pointer;
  }

  .customise-slider::-moz-range-thumb {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #43359B;
    cursor: pointer;
  }
`;

const RangeSlider = ({
  designValue,
  designProp,
  min = rangeSliderDefaultProps.min,
  max = rangeSliderDefaultProps.max,
  setOption,
  old,
  step = rangeSliderDefaultProps.step,
}) => {
  const [sliderValue, setSliderValue] = useState(designValue);
  const localDesignValue = useRef(designValue);

  const updatePdfDesign = useRef(debounce((value) => {
    const updatedValue = parseInt(value, 10);
    if (value > max) {
      setSliderValue(max);
      toast.error(`Oops! Exceeded ${max}`);
      return;
    }
    if (value < min) {
      setSliderValue(min);
      toast.error(`Oops! Less than ${min}`);
      return;
    }
    if (localDesignValue.current !== updatedValue) {
      setOption(designProp, updatedValue, old && 'old');
    }
  }, 1000));

  useEffect(() => updatePdfDesign.current(sliderValue), [sliderValue]);

  useEffect(() => {
    if (designValue !== localDesignValue.current) {
      localDesignValue.current = designValue;
      setSliderValue(designValue);
    }
  }, [designValue]);

  return (
    <SliderWrapper>
      <input
        id={designProp}
        className="customise-slider"
        type="range"
        min={min}
        max={max}
        step={step || 5}
        value={sliderValue}
        onChange={(e) => setSliderValue(e.target.value)}
        onBlur={(e) => setSliderValue(e.target.value)}
      />
      <input
        className="range-value"
        type="number"
        value={sliderValue}
        onChange={(e) => setSliderValue(e.target.value)}
        onBlur={(e) => setSliderValue(e.target.value)}
      />
    </SliderWrapper>
  );
};

const rangeSliderDefaultProps = {
  min: 0,
  max: 100,
  step: 5,
};

RangeSlider.propTypes = {
  designProp: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]).isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  setOption: PropTypes.func.isRequired,
  old: PropTypes.bool.isRequired,
};

export default RangeSlider;
