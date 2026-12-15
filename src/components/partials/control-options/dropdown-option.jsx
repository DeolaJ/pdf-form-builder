/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import isEmpty from 'lodash/isEmpty';
import isEqual from 'lodash/isEqual';

const DropdownSelect = styled.select`
  border: 1px solid #C4C4C4;
  border-radius: 1px;
  padding: .625rem 1.75rem .625rem 1.125rem;
  font-size: .75rem;
  line-height: 1rem;
  width: 100%;
  color: #252525;
  -webkit-appearance: none;
  -moz-appearance: none;
  background: transparent;
  background-image: url("data:image/svg+xml;charset=US-ASCII,<svg xmlns='http://www.w3.org/2000/svg' width='4' height='5' viewBox='0 0 4 5'><path fill='%23666' d='M2 0L0 2h4zm0 5L0 3h4z'/></svg>");
  background-repeat: no-repeat;
  background-position-x: calc(100% - .625rem);
  background-position-y: 50%;
`;

const DropdownOption = ({
  controlValue, controlProp, options, setControlOption, index = dropdownOptionDefaultProps.index,
  isTableProp = dropdownOptionDefaultProps.isTableProp,
  isPropInArray = dropdownOptionDefaultProps.isPropInArray,
  tablePropIndex = dropdownOptionDefaultProps.tablePropIndex,
}) => {
  const [dropdownValue, setDropdownValue] = useState(controlValue);

  const updateFieldControl = useRef((value, currentValue) => {
    if (!isEqual(currentValue, value)) {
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
  });

  useEffect(() => updateFieldControl.current(dropdownValue, controlValue), [dropdownValue]);

  useEffect(() => {
    // If the reset button is clicked
    if (controlValue !== dropdownValue) {
      setDropdownValue(controlValue);
    }
  }, [controlValue]);

  return (
    <DropdownSelect
      value={dropdownValue}
      onChange={(e) => setDropdownValue(e.target.value)}
      onBlur={(e) => setDropdownValue(e.target.value)}
    >
      {
        !isEmpty(options) && options.map((option) => (
          <option
            key={option.key || option.label}
            value={option.value}
          >
            {option.label || option.text}
          </option>
        ))
      }
    </DropdownSelect>
  );
};

const dropdownOptionDefaultProps = {
  index: '',
  isTableProp: false,
  isPropInArray: false,
  tablePropIndex: -1,
};

DropdownOption.propTypes = {
  controlProp: PropTypes.string.isRequired,
  controlValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool, PropTypes.array],
  ).isRequired,
  options: PropTypes.arrayOf(PropTypes.object).isRequired,
  setControlOption: PropTypes.func.isRequired,
  index: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  isTableProp: PropTypes.bool,
  tablePropIndex: PropTypes.number,
  isPropInArray: PropTypes.bool,
};

export default DropdownOption;
