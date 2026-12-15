/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import isEmpty from 'lodash/isEmpty';
import isEqual from 'lodash/isEqual';
import Button from '../button';

const DropdownSelect = styled.select`
  border: 1px solid #C4C4C4;
  border-radius: 1px;
  padding: .625rem 1.75rem .625rem 1.125rem;
  font-size: .75rem;
  width: 100%;
  line-height: 1rem;
  color: #252525;
  -webkit-appearance: none;
  -moz-appearance: none;
  background: transparent;
  background-image: url("data:image/svg+xml;charset=US-ASCII,<svg xmlns='http://www.w3.org/2000/svg' width='4' height='5' viewBox='0 0 4 5'><path fill='%23666' d='M2 0L0 2h4zm0 5L0 3h4z'/></svg>");
  background-repeat: no-repeat;
  background-position-x: calc(100% - .625rem);
  background-position-y: 50%;

  + .default-button {
    font-size: .75rem;
    color: #252525;
    font-weight: 500;
    padding: .58rem 1rem;
    margin-bottom: 0;
    border: 1px solid #C4C4C4;
    display: inline-block;
    border-radius: 1px;
    margin-bottom: 0;
    text-transform: capitalize;
    cursor: pointer;
    margin-top: 1rem;
  }
`;

const DropdownOption = ({
  designValue, designProp, options, setOption, old,
  defaultValue = dropdownOptionDefaultProps.defaultValue,
}) => {
  const localDesignValue = useRef(designValue);
  const [dropdownValue, setDropdownValue] = useState(localDesignValue.current);

  const updatePdfDesign = useRef((value) => {
    if (!isEqual(localDesignValue.current, value)) {
      setOption(designProp, value, old && 'old');
    }
  });

  const resetDefault = () => {
    setDropdownValue(defaultValue);
  };

  useEffect(() => {
    if (!isEqual(designValue, localDesignValue.current)) {
      localDesignValue.current = designValue;
      setDropdownValue(localDesignValue.current);
    }
  }, [designValue]);

  useEffect(() => {
    updatePdfDesign.current(dropdownValue, options);
  }, [dropdownValue]);

  return (
    <>
      <DropdownSelect
        value={dropdownValue}
        onChange={(e) => setDropdownValue(e.target.value)}
        onBlur={(e) => setDropdownValue(e.target.value)}
      >
        {
          !isEmpty(options) && options.map((option) => (
            <React.Fragment key={option.key || option.text}>
              <option
                value={option.value}
              >
                {option.label || option.text}
              </option>
            </React.Fragment>
          ))
        }
      </DropdownSelect>
      {
        !isEmpty(dropdownValue) && !isEmpty(defaultValue) && (dropdownValue !== defaultValue) && (
          <Button
            text="Set default"
            type="secondary"
            className="default-button"
            onClick={resetDefault}
          />
        )
      }
    </>
  );
};

const dropdownOptionDefaultProps = {
  defaultValue: [],
};

DropdownOption.propTypes = {
  designProp: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([
    PropTypes.string, PropTypes.number, PropTypes.bool, PropTypes.object, PropTypes.array,
  ]).isRequired,
  options: PropTypes.arrayOf(PropTypes.object).isRequired,
  setOption: PropTypes.func.isRequired,
  old: PropTypes.bool.isRequired,
  defaultValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool, PropTypes.object, PropTypes.array],
  ),
};

export default DropdownOption;
