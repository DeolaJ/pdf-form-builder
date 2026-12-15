/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { HexColorPicker, HexColorInput } from 'react-colorful';
import debounce from 'lodash/debounce';
import styled from '@emotion/styled';

const Popover = styled.div`
  position: absolute;
  z-index: 2;
`;

const PickerPanel = styled.div`
  position: relative;
  background: white;
  padding: .5rem;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, .2);

  input {
    margin-top: .5rem;
    width: 100%;
    padding: .25rem .5rem;
    border: 1px solid #C4C4C4;
    border-radius: 2px;
    font-size: .75rem;
  }
`;

const Cover = styled.div`
  position: fixed;
  top: 0px;
  right: 0px;
  bottom: 0px;
  left: 0px;
`;

const ColorPlaceholder = styled.span`
  background-color: ${(props) => (props.color ? props.color : null)};
  width: 25px;
  height: 25px;
  border-radius: 1px;
  border: ${(props) => (!props.color || (props.color === '#ffffff') ? '1px solid #C4C4C4' : null)};
`;

const ColorPickerWrapper = styled.div`
  border: 1px solid #C4C4C4;
  border-radius: 1px;
  padding: .625rem;

  > button {
    display: flex;
    align-items: center;
    background: white;
    padding: 0;
    border: none;
    outline: none;
    justify-content: flex-start;

    span {
      display: block;
      padding: 0 1.125rem;
      font-size: .75rem;
      line-height: 1rem;
      color: #252525;
    }
  }
`;

const ColorPicker = ({
  designValue, designProp, setOption, old,
}) => {
  const [open, setOpen] = useState(false);
  const [designColor, setDesignColor] = useState(designValue);

  const localDesignValue = useRef(designValue);

  const updatePdfDesign = useRef(debounce((value) => {
    if (localDesignValue.current !== value) {
      setOption(designProp, value, old && 'old');
    }
  }, 1000));

  const updateDesignColor = (color) => {
    setDesignColor(color);
  };

  useEffect(() => {
    if (designValue !== localDesignValue.current) {
      localDesignValue.current = designValue;
      setDesignColor(designValue);
    }
  }, [designValue]);

  useEffect(() => updatePdfDesign.current(designColor), [designColor]);

  return (
    <ColorPickerWrapper>
      <button
        type="button"
        onClick={() => setOpen(!open)}
      >
        <ColorPlaceholder color={designColor} />
        <span>
          {
            !designColor

              ? (
                ' Select colour'
              )

              : (
                designColor
              )
          }
        </span>
      </button>
      {
        open && (
          <>
            <Popover>
              <Cover onClick={() => setOpen(false)} />
              <PickerPanel>
                <HexColorPicker color={designColor || '#ffffff'} onChange={updateDesignColor} />
                <HexColorInput color={designColor || ''} onChange={updateDesignColor} prefixed />
              </PickerPanel>
            </Popover>
          </>
        )
      }
    </ColorPickerWrapper>
  );
};

ColorPicker.propTypes = {
  designProp: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]).isRequired,
  setOption: PropTypes.func.isRequired,
  old: PropTypes.bool.isRequired,
};

export default ColorPicker;
