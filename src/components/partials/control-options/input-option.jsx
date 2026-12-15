/* eslint-disable max-statements */
/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import debounce from 'lodash/debounce';
import { toast } from 'react-toastify';

const InputWrapper = styled.div`
  .input-value,
  .number-value {
    padding: .8rem 1.325rem;
    width: 100%;
    background: transparent;
    line-height: 16px;
    color: #3F3E3E;
    border-radius: 2px;
    font-weight: 400;
    font-size: 12px;
    border: 1px solid #C4C4C4;
    border-radius: 1px;
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }
`;

const InputRangeWrapper = styled.div`
  display: flex;
  align-items: center;

  .range-input {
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
    border-radius: 1px;
    margin-left: 3px;
    font-size: 12px;    
    width: inherit;
    border: none;
    flex-shrink: 1;
    border: 1px solid #C4C4C4;
    text-align: center;
    flex-basis: 25%;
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

  .range-input::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #43359B;
    cursor: pointer;
  }

  .range-input::-moz-range-thumb {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #43359B;
    cursor: pointer;
  }
`;

const InputOption = ({
  controlValue,
  controlProp,
  min = inputOptionDefaultProps.min,
  max = inputOptionDefaultProps.max,
  setControlOption,
  type,
  index = inputOptionDefaultProps.index,
  step = inputOptionDefaultProps.step,
  isTableProp = inputOptionDefaultProps.isTableProp,
  tablePropIndex = inputOptionDefaultProps.tablePropIndex,
  isPropInArray = inputOptionDefaultProps.isPropInArray,
  textarea = inputOptionDefaultProps.textarea,
  placeholder = inputOptionDefaultProps.placeholder,
}) => {
  switch (type) {
    case 'range': {
      const [inputValue, setInputValue] = useState(controlValue);

      const updateFieldControl = useRef(debounce((value, currentValue) => {
        if (value > max) {
          setInputValue(max);
          toast.error(`Oops! Exceeded ${max}`, {
            toastId: 'more-than-allowable',
          });
          return;
        }
        if (value < min) {
          setInputValue(min);
          toast.error(`Oops! Less than ${min}`, {
            toastId: 'less-than-allowable',
          });
          return;
        }
        const updatedValue = parseInt(value, 10) || 0;
        if (currentValue !== updatedValue) {
          if (isTableProp && isPropInArray) {
            setControlOption(controlProp, updatedValue, index, isTableProp, tablePropIndex);
          }
          if (isTableProp && !isPropInArray) {
            setControlOption(controlProp, updatedValue, '', isTableProp, tablePropIndex);
          }
          if (!isTableProp) {
            setControlOption(controlProp, updatedValue, index);
          }
        }
      }, 1000));

      useEffect(() => updateFieldControl.current(inputValue, controlValue), [inputValue]);

      useEffect(() => {
        // If the reset button is clicked
        if (controlValue !== inputValue) {
          setInputValue(controlValue);
        }
      }, [controlValue]);

      return (
        <InputRangeWrapper>
          <input
            id={controlProp}
            className="range-input"
            type="range"
            min={min}
            max={max}
            step={step}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onBlur={(e) => setInputValue(e.target.value)}
          />
          <input
            className="range-value"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onBlur={(e) => setInputValue(e.target.value)}
          />
        </InputRangeWrapper>
      );
    }

    case 'text': {
      const maximumLen = max || 300;
      const [inputValue, setInputValue] = useState(controlValue);

      const updateFieldControl = useRef(debounce((value, currentValue) => {
        if (value.length > maximumLen) {
          setInputValue(value.substring(0, maximumLen));
          toast.error(`Oops! Exceeded ${maximumLen} characters`, {
            toastId: 'characters-exceeded',
          });
          return;
        }
        if (currentValue !== value) {
          if (isTableProp && isPropInArray) {
            setControlOption(controlProp, value, index, isTableProp, tablePropIndex);
          }
          if (isTableProp && !isPropInArray) {
            setControlOption(controlProp, value, '', isTableProp, tablePropIndex);
          }
          if (!isTableProp) {
            setControlOption(controlProp, value, index);
          }
        }
      }, 800));

      useEffect(() => updateFieldControl.current(inputValue, controlValue), [inputValue]);

      useEffect(() => {
        // If the reset button is clicked
        if (controlValue !== inputValue) {
          setInputValue(controlValue);
        }
      }, [controlValue]);

      return (
        <InputWrapper>
          {
            textarea ? (
              <textarea
                className="input-value"
                type="text"
                value={inputValue}
                placeholder={placeholder}
                onChange={(e) => setInputValue(e.target.value)}
                onBlur={(e) => setInputValue(e.target.value)}
              />
            ) : (
              <input
                className="input-value"
                type="text"
                value={inputValue}
                placeholder={placeholder}
                onChange={(e) => setInputValue(e.target.value)}
                onBlur={(e) => setInputValue(e.target.value)}
              />
            )
          }
        </InputWrapper>
      );
    }

    case 'number': {
      const [inputValue, setInputValue] = useState(controlValue);

      const updateFieldControl = useRef(debounce((value, currentValue) => {
        const updatedValue = parseInt(value, 10) || 0;
        if (currentValue !== updatedValue) {
          if (isTableProp && isPropInArray) {
            setControlOption(controlProp, updatedValue, index, isTableProp, tablePropIndex);
          }
          if (isTableProp && !isPropInArray) {
            setControlOption(controlProp, updatedValue, '', isTableProp, tablePropIndex);
          }
          if (!isTableProp) {
            setControlOption(controlProp, updatedValue, index);
          }
        }
      }, 800));

      useEffect(() => updateFieldControl.current(inputValue, controlValue), [inputValue]);

      useEffect(() => {
        // If the reset button is clicked
        if (controlValue !== inputValue) {
          setInputValue(controlValue);
        }
      }, [controlValue]);
      return (
        <InputWrapper>
          <input
            className="number-value"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onBlur={(e) => setInputValue(e.target.value)}
          />
        </InputWrapper>
      );
    }

    default: return null;
  }
};

const inputOptionDefaultProps = {
  min: 0,
  max: 100,
  step: 1,
  index: '',
  isTableProp: false,
  isPropInArray: false,
  tablePropIndex: -1,
  placeholder: '',
  textarea: false,
};

InputOption.propTypes = {
  controlProp: PropTypes.string.isRequired,
  controlValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool],
  ).isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  setControlOption: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
  index: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  step: PropTypes.number,
  isTableProp: PropTypes.bool,
  tablePropIndex: PropTypes.number,
  isPropInArray: PropTypes.bool,
  textarea: PropTypes.bool,
  placeholder: PropTypes.string,
};

export default InputOption;
