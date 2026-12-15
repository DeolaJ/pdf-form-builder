/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';

const OptionsRowWrapper = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  border: 1px solid #C4C4C4;;
  border-radius: 1px;
  
  .layout-item {
    border-radius: 1px;
    color: black;
    font-size: .75rem;
    padding: 1rem 0;
    text-align: center;
    font-size: 12px;
    padding: .625rem 0;
    background-color: transparent;
    border: none;
    flex: 1;
    border-right: 1px solid #C4C4C4;

    &.active {
      border: none;
      background-color: #43359B;
      color: #F9F9F9;
    }

    &.disabled {
      cursor: not-allowed;
    }

    &.last-item {
      border-right: none;
    }
  }
`;

const OptionRow = ({
  designValue, designProp, options, setOption, old,
}) => {
  const [optionValue, setOptionValue] = useState(designValue);
  const localDesignValue = useRef(designValue);

  const updatePdfDesign = useRef((value) => {
    if (localDesignValue.current !== value) {
      setOption(designProp, value, old && 'old');
    }
  });

  useEffect(() => updatePdfDesign.current(optionValue), [optionValue]);

  useEffect(() => {
    if (designValue !== localDesignValue.current) {
      localDesignValue.current = designValue;
      setOptionValue(designValue);
    }
  }, [designValue]);

  return (
    <OptionsRowWrapper id={designProp} role="menu">
      {
        options.map((option, index) => (
          <button
            type="button"
            key={option.label}
            className={
              `layout-item ${index === (options.length - 1) ? 'last-item' : ''} ${optionValue === option.value ? 'active' : null}`
            }
            role="menuitem"
            onClick={() => setOptionValue(option.value)}
          >
            <div>
              { option.label }
            </div>
          </button>
        ))
      }
    </OptionsRowWrapper>
  );
};

OptionRow.propTypes = {
  designProp: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]).isRequired,
  options: PropTypes.arrayOf(PropTypes.object).isRequired,
  setOption: PropTypes.func.isRequired,
  old: PropTypes.bool.isRequired,
};

export default OptionRow;
