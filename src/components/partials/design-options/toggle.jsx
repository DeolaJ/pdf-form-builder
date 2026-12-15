/* eslint-disable max-lines-per-function */
import React, { useEffect, useState, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';

const ToggleWrapper = styled.div`
  margin-top: -1.3rem;
  
  .design-toggle-checkbox {
    height: 0;
    width: 0;
    visibility: hidden;
  }

  .design-toggle-label {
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

  .design-toggle-label .design-toggle-button {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 0;
    width: 1.7rem;
    height: 1.1rem;
    border-radius: 100px;
    transition: 0.2s;
    background: #929292;
  }

  .design-toggle-checkbox:checked + .design-toggle-label .design-toggle-button {
    left: initial;
    background: #1A3AAB;
  }

  .design-toggle-label:active .design-toggle-button {
    width: 3.125rem;
  }
`;

const Toggle = ({
  designValue, designProp, setOption, old,
}) => {
  const [toggleValue, setToggleValue] = useState(designValue);
  const localDesignValue = useRef(designValue);

  const updatePdfDesign = useRef((value) => {
    if (localDesignValue.current !== value) {
      setOption(designProp, value, old && 'old');
    }
  });

  useEffect(() => {
    if (designValue !== localDesignValue.current) {
      localDesignValue.current = designValue;
      setToggleValue(designValue);
    }
  }, [designValue]);

  useEffect(() => updatePdfDesign.current(toggleValue), [toggleValue]);

  return (
    <ToggleWrapper>
      <input
        checked={toggleValue}
        onChange={() => setToggleValue((previousValue) => !previousValue)}
        className="design-toggle-checkbox"
        id="design-toggle-new"
        type="checkbox"
      />
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
      <label
        className="design-toggle-label"
        htmlFor="design-toggle-new"
        style={{ background: toggleValue && 'rgba(89, 114, 206, .5)' }}
      >
        <span className="design-toggle-button" />
      </label>
    </ToggleWrapper>
  );
};

Toggle.propTypes = {
  designProp: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]).isRequired,
  setOption: PropTypes.func.isRequired,
  old: PropTypes.bool.isRequired,
};

export default Toggle;
