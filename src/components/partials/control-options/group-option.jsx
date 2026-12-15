/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import isEqual from 'lodash/isEqual';
import debounce from 'lodash/debounce';
import { FiTrash, FiPlus, FiRefreshCw } from 'react-icons/fi';
import Button from '../button';

const GroupWrapper = styled.div`
  margin: 1rem 0 .5rem;

  input.input-value {
    border: none;
  }

  .upload-option {
    padding: .8rem 1.325rem;
  }

  button {
    padding: .5rem .875rem;
    font-weight: 500;
    font-size: 12px;
    border: none;
    flex-shrink: 1;
    line-height: 15px;
    text-align: center;
    margin-left: 0;
    box-shadow: none;
    background: rgba(222, 222, 222, 0.25);
    border-radius: 3px;
    color: #252525;
    box-shadow: none;

    + button {
      margin-left: .5rem;
    }
  }

  .delete-option {
    background: rgba(255, 110, 91, 0.1);
    border-radius: 2px;
    border: none;
    color: #FC260A;
    padding: .475rem 0.9rem;
    font-size: .75rem;
    margin-bottom: 1.275rem;
  }
`;

const GroupActionWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const GroupComponentsWrapper = styled.div`
  margin-bottom: .5rem;
  border: 1px solid rgba(196, 196, 196, 0.4);
  border-radius: 2px;

  > * + * {
    border-top: 0.5px solid rgba(196, 196, 196, 0.5);
  }
`;

const GroupOption = ({
  controlProp, controlValue, setControlOption, subComponentProps, type,
  increment,
}) => {
  const [optionValue, setOptionValue] = useState(controlValue);

  const deleteOptionValue = (index) => {
    const newOption = [...optionValue];
    newOption.splice(index, 1);
    setOptionValue(newOption);
  };

  const resetValue = () => {
    if (type === 'string') {
      return '';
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
      setControlOption(controlProp, value);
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
    <GroupWrapper>
      {
        optionValue.map((option, index) => (
          <React.Fragment
            // Unique key for each based on index
            // eslint-disable-next-line react/no-array-index-key
            key={`${option} ${index}`}
          >
            <GroupComponentsWrapper>
              {
                subComponentProps.map((subComponent) => {
                  const ItemComponent = subComponent.ControlComponent;

                  return (
                    <ItemComponent
                      // eslint-disable-next-line react/no-array-index-key
                      key={`${subComponent.controlProp} ${index}`}
                      label={subComponent.label}
                      type={subComponent.type}
                      placeholder={subComponent.placeholder}
                      controlProp={subComponent.controlProp}
                      controlValue={subComponent.controlValue[index] || resetValue()}
                      setControlOption={setControlOption}
                      options={subComponent.options}
                      index={index}
                    />
                  );
                })
              }
            </GroupComponentsWrapper>
            {
              increment && (
                <Button
                  type="secondary icon"
                  className="delete-option"
                  leftIcon={<FiTrash size={16} />}
                  text="Delete option"
                  ariaLabel="Delete this option"
                  onClick={() => deleteOptionValue(index)}
                />
              )
            }
          </React.Fragment>
        ))
      }
      {
        increment && (
          <GroupActionWrapper>
            <Button
              type="primary icon"
              leftIcon={<FiPlus size={16} />}
              text="Add Option"
              onClick={addOptionValue}
              disabled={optionValue.length >= 20}
            />
            <Button
              type="primary icon"
              leftIcon={<FiRefreshCw size={16} />}
              text="Clear all"
              onClick={clearOptionValues}
            />
          </GroupActionWrapper>
        )
      }
    </GroupWrapper>
  );
};

GroupOption.propTypes = {
  controlProp: PropTypes.string.isRequired,
  controlValue: PropTypes.arrayOf(PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.string,
    PropTypes.array,
    PropTypes.number,
  ])).isRequired,
  setControlOption: PropTypes.func.isRequired,
  subComponentProps: PropTypes.arrayOf(PropTypes.object).isRequired,
  type: PropTypes.string.isRequired,
  increment: PropTypes.bool.isRequired,
};

export default GroupOption;
