/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import ErrorBoundary from '../../layout/connect-layouts/connect-error-boundary';

const DesignFieldWrapper = styled.div`
  margin-bottom: 1.625rem;

  label {
    font-weight: 400;
    font-size: 14px;
    line-height: 17px;
    color: #252525;
    display: block;
    margin-bottom: .75rem;
  }

  .unit {
    font-size: 12px;
    margin-left: 4px;
  }
`;

const DesignField = ({
  label,
  designValue,
  designProp,
  DesignComponent,
  setOption,
  min = designFieldDefaultProps.min,
  max = designFieldDefaultProps.max,
  options = designFieldDefaultProps.options,
  old = designFieldDefaultProps.old,
  defaultValue = designFieldDefaultProps.defaultValue,
  step = designFieldDefaultProps.step,
  unit = designFieldDefaultProps.unit,
}) => (
  <DesignFieldWrapper>
    <label htmlFor={designProp}>
      <span>
        {label}
      </span>
      {
        unit && (
          <span className="unit">
            {`(${unit})`}
          </span>
        )
      }
    </label>
    <ErrorBoundary
      undo
    >
      <DesignComponent
        designValue={designValue}
        designProp={designProp}
        setOption={setOption}
        min={min}
        max={max}
        step={step}
        options={options}
        old={old}
        defaultValue={defaultValue}
      />
    </ErrorBoundary>
  </DesignFieldWrapper>
);

const designFieldDefaultProps = {
  min: 0,
  max: 100,
  options: [{}],
  old: false,
  defaultValue: [],
  step: 5,
  unit: '',
};

DesignField.propTypes = {
  label: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([
    PropTypes.string, PropTypes.number, PropTypes.bool, PropTypes.object, PropTypes.array,
  ]).isRequired,
  designProp: PropTypes.string.isRequired,
  DesignComponent: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(PropTypes.object),
  setOption: PropTypes.func.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  old: PropTypes.bool,
  defaultValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool, PropTypes.object, PropTypes.array],
  ),
  unit: PropTypes.string,
};

export default DesignField;
