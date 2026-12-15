/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import isEmpty from 'lodash/isEmpty';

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
  cursor: ${(props) => (props.disabled && 'not-allowed')};
`;

const RowDropdownOption = ({
  controlValue, options, doProcessNewRowControlTemp, rowInternalId,
  pageElements,
}) => {
  const [dropdownValue, setDropdownValue] = useState('');

  const updateFieldControl = useRef((value, currentValue, rowId) => {
    if (currentValue.length < 3) {
      doProcessNewRowControlTemp(value, rowId, pageElements.identifiers);
    }
    setDropdownValue('');
  });

  useEffect(() => {
    if (dropdownValue !== '') {
      updateFieldControl.current(
        dropdownValue, controlValue, rowInternalId, pageElements.identifiers,
      );
    }
  }, [dropdownValue]);

  return (
    <DropdownSelect
      value={dropdownValue}
      onChange={(e) => setDropdownValue(e.target.value)}
      onBlur={(e) => setDropdownValue(e.target.value)}
      disabled={pageElements.elements[rowInternalId].props.controls.length === 3}
    >
      {
        !isEmpty(options) && options.map((option) => (
          <option
            key={option.key}
            value={option.value}
          >
            {option.text}
          </option>
        ))
      }
    </DropdownSelect>
  );
};

RowDropdownOption.propTypes = {
  controlValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool, PropTypes.array],
  ).isRequired,
  options: PropTypes.arrayOf(PropTypes.object).isRequired,
  doProcessNewRowControlTemp: PropTypes.func.isRequired,
  rowInternalId: PropTypes.string.isRequired,
  pageElements: PropTypes.shape({
    elements: PropTypes.object,
    elementIds: PropTypes.array,
    identifiers: PropTypes.object,
  }).isRequired,
};

export default RowDropdownOption;
