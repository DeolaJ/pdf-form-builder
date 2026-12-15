/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import isEqual from 'lodash/isEqual';
import debounce from 'lodash/debounce';
import { toast } from 'react-toastify';
import { FiTrash } from 'react-icons/fi';
import Button from '../button';

const ListItemWrapper = styled.div`
  display: flex;
  align-items: stretch;
  border: 1px solid #C4C4C4;
  border-bottom: none;

  .list-input {
    border: none !important;
    padding: .7rem 1.325rem;
    border: none;
    color: #252525;
    flex-grow: 1;
    border-radius: 5px;
    background: transparent;
  }

  .delete-button {
    height: 100%;
  }

  + div {
    border-top: 0.5px solid rgba(196, 196, 196, 0.5);
  }

  ${(props) => (props.last && `
    border-bottom: 1px solid #C4C4C4;
  `)};
`;

const ListButtonWrapper = styled.div`
  margin-left: .5rem;

  img {
    width: 15px;
  }
`;

const ListOptionComponent = ({
  componentValue, setParentOptionValue, index, deleteOptionValue,
  increment, last, placeholder, disabled = listOptionComponentDefaultProps.disabled,
}) => {
  const maximumLen = 140;
  const [optionItem, setOptionItem] = useState(componentValue);

  const updateParentOption = useRef(debounce((value, currentValue) => {
    if (!isEqual(currentValue, value)) {
      setParentOptionValue((option) => {
        const newOption = [...option];
        newOption[index] = value;
        return newOption;
      });
    }
  }, 800));

  const updateInputValue = (value) => {
    if (value.length > maximumLen) {
      setOptionItem(value.substring(0, maximumLen));
      toast.error(`Maximum allowed input length is ${maximumLen} characters`);
    } else {
      setOptionItem(value);
    }
  };

  useEffect(() => updateParentOption.current(optionItem, componentValue), [optionItem]);

  useEffect(() => {
    // If the reset button is clicked
    if (!isEqual(componentValue, optionItem)) {
      setOptionItem(componentValue);
    }
  }, [componentValue]);

  return (
    <ListItemWrapper last={last}>
      <input
        className="list-input"
        type="text"
        value={optionItem}
        placeholder={placeholder}
        onChange={(e) => (updateInputValue(e.target.value))}
        onBlur={(e) => (updateInputValue(e.target.value))}
      />
      {
        increment && (
          <ListButtonWrapper>
            <Button
              className="delete-button"
              type="icon"
              text={<FiTrash size={16} />}
              ariaLabel="Delete this option"
              onClick={() => deleteOptionValue(index)}
              disabled={disabled}
            />
          </ListButtonWrapper>
        )
      }
    </ListItemWrapper>
  );
};

const listOptionComponentDefaultProps = {
  disabled: false,
};

ListOptionComponent.propTypes = {
  componentValue: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.string,
    PropTypes.array,
    PropTypes.number,
  ]).isRequired,
  setParentOptionValue: PropTypes.func.isRequired,
  index: PropTypes.number.isRequired,
  deleteOptionValue: PropTypes.func.isRequired,
  increment: PropTypes.bool.isRequired,
  disabled: PropTypes.bool,
  last: PropTypes.bool.isRequired,
  placeholder: PropTypes.string.isRequired,
};

export default ListOptionComponent;
