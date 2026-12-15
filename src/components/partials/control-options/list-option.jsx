/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import isEqual from 'lodash/isEqual';
import debounce from 'lodash/debounce';
import { FiPlus, FiRefreshCw } from 'react-icons/fi';
import Button from '../button';
import ListOptionComponent from './list-option-component';

const ListWrapper = styled.div`

  button {
    padding: .5rem .875rem;
    font-weight: 500;
    font-size: 12px;
    border: none;
    flex-shrink: 1;
    line-height: 15px;
    text-align: center;
    margin-left: 0;
    background: rgba(222, 222, 222, 0.25);
    box-shadow: none;
    border-radius: 3px;
    color: #252525;

    + button {
      margin-left: .5rem;
    }
  }
`;

const ListActionWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-top: .825rem;
  
  &.action-wrapper {
    border: none;
  }
`;

const ListOption = ({
  controlValue, controlProp, setControlOption, type, increment,
  isTableProp = listOptionDefaultProps.isTableProp,
  tablePropIndex = listOptionDefaultProps.tablePropIndex,
  isPropInArray = listOptionDefaultProps.isPropInArray,
  placeholder,
  optionText = listOptionDefaultProps.optionText,
  max = listOptionDefaultProps.max, min = listOptionDefaultProps.min,
}) => {
  const [optionValue, setOptionValue] = useState(controlValue);

  const deleteOptionValue = (index) => {
    const newOption = [...optionValue];
    newOption.splice(index, 1);
    setOptionValue(newOption);
  };

  const resetValue = () => {
    if (type === 'string') {
      if (optionText) {
        return optionText;
      }
      return 'Option';
    }
    if (type === 'integer') {
      return 0;
    }
    if (type === 'array') {
      return [];
    }
    if (type === 'object') {
      return {};
    }
    return undefined;
  };

  const addOptionValue = () => {
    const newOption = [...optionValue];
    const newValue = resetValue();
    newOption.push(newValue);
    setOptionValue(newOption);
  };

  const clearOptionValues = () => {
    const newValue = resetValue();
    const newOption = [newValue];
    setOptionValue(newOption);
  };

  const updateFieldControl = useRef(debounce((value, currentValue) => {
    if (!isEqual(currentValue, value)) {
      if (isTableProp && isPropInArray) {
        setControlOption(controlProp, value, '', isTableProp, tablePropIndex);
      }
      if (isTableProp && !isPropInArray) {
        setControlOption(controlProp, value, '', isTableProp, tablePropIndex);
      }
      if (!isTableProp) {
        setControlOption(controlProp, value);
      }
    }
  }, 500));

  useEffect(() => updateFieldControl.current(optionValue, controlValue), [optionValue]);

  useEffect(() => {
    // If the reset button is clicked
    if (!isEqual(controlValue, optionValue)) {
      setOptionValue(controlValue);
    }
  }, [controlValue]);

  return (
    <ListWrapper>
      {
        optionValue.map((listItem, index) => (
          <ListOptionComponent
            // Unique key for each based on index
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            last={index === (optionValue.length - 1)}
            componentValue={listItem}
            deleteOptionValue={deleteOptionValue}
            disabled={min ? (optionValue.length <= min) : null}
            increment={increment}
            setParentOptionValue={setOptionValue}
            index={index}
            placeholder={placeholder}
          />
        ))
      }
      {
        increment && (
          <ListActionWrapper className="action-wrapper">
            <Button
              type="primary icon"
              leftIcon={<FiPlus size={16} />}
              text={optionText ? `Add ${optionText}` : 'Add Option'}
              onClick={addOptionValue}
              disabled={max ? (optionValue.length >= max) : (optionValue.length >= 20)}
            />
            <Button
              type="primary icon"
              leftIcon={<FiRefreshCw size={16} />}
              text="Clear all"
              onClick={clearOptionValues}
            />
          </ListActionWrapper>
        )
      }
    </ListWrapper>
  );
};

const listOptionDefaultProps = {
  isTableProp: false,
  isPropInArray: false,
  tablePropIndex: -1,
  optionText: '',
  max: 0,
  min: 0,
};

ListOption.propTypes = {
  controlProp: PropTypes.string.isRequired,
  controlValue: PropTypes.arrayOf(PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.string,
    PropTypes.array,
    PropTypes.number,
  ])).isRequired,
  setControlOption: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
  increment: PropTypes.bool.isRequired,
  isTableProp: PropTypes.bool,
  tablePropIndex: PropTypes.number,
  min: PropTypes.number,
  max: PropTypes.number,
  isPropInArray: PropTypes.bool,
  placeholder: PropTypes.string.isRequired,
  optionText: PropTypes.string,
};

export default ListOption;
