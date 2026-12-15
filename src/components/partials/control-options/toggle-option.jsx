/* eslint-disable max-lines-per-function */
import React, { useEffect, useState, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import debounce from 'lodash/debounce';
import { alertError } from '../../../utils/utils';

const ToggleWrapper = styled.div`
  margin-top: -1.3rem;
  
  .control-toggle-checkbox {
    height: 0;
    width: 0;
    visibility: hidden;
  }

  .control-toggle-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    width: 3.125rem;
    height: 1.1rem;
    background: rgba(196, 196, 196, .5);
    border-radius: 100px;
    position: relative;
    transition: background-color .2s;
  }

  .control-toggle-label .control-toggle-button {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 1.7rem;
    height: 1.1rem;
    border-radius: 100px;
    transition: 0.2s;
    background: #929292;
  }

  .control-toggle-checkbox:checked + .control-toggle-label .control-toggle-button {
    left: 100%;
    transform: translateX(-100%);
    background: #1A3AAB;
  }

  .control-toggle-label:active .control-toggle-button {
    width: 3.125rem;
  }
`;

const ToggleOption = ({
  controlValue, controlProp, setControlOption, index = toggleOptionDefaultProps.index,
  isTableProp = toggleOptionDefaultProps.isTableProp,
  tablePropIndex = toggleOptionDefaultProps.tablePropIndex,
  isPropInArray = toggleOptionDefaultProps.isPropInArray,
  disabled = toggleOptionDefaultProps.disabled,
  disabledText = toggleOptionDefaultProps.disabledText,
}) => {
  const [toggleValue, setToggleValue] = useState(controlValue);
  const updateFieldControl = useRef(debounce((value, currentValue) => {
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
  }, 500));

  const toggleId = `checkbox-${Math.random() * 10}`;

  useEffect(() => {
    updateFieldControl.current(toggleValue, controlValue);
  }, [toggleValue]);

  useEffect(() => {
    // If the reset button is clicked
    if (controlValue !== toggleValue) {
      setToggleValue(controlValue);
    }
  }, [controlValue]);

  return (
    <ToggleWrapper>
      <input
        checked={toggleValue}
        onChange={() => {
          if (disabled) {
            alertError(disabledText);
          } else {
            setToggleValue(!toggleValue);
          }
        }}
        className="control-toggle-checkbox"
        type="checkbox"
        id={toggleId}
      />
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
      <label
        className="control-toggle-label"
        htmlFor={toggleId}
        style={{ background: toggleValue && 'rgba(89, 114, 206, .5)' }}
      >
        <span className="control-toggle-button" />
      </label>
    </ToggleWrapper>
  );
};

const toggleOptionDefaultProps = {
  index: '',
  isTableProp: false,
  isPropInArray: false,
  tablePropIndex: -1,
  disabled: false,
  disabledText: '',
};

ToggleOption.propTypes = {
  controlProp: PropTypes.string.isRequired,
  controlValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool],
  ).isRequired,
  setControlOption: PropTypes.func.isRequired,
  index: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  isTableProp: PropTypes.bool,
  tablePropIndex: PropTypes.number,
  isPropInArray: PropTypes.bool,
  disabled: PropTypes.bool,
  disabledText: PropTypes.string,
};

export default ToggleOption;
