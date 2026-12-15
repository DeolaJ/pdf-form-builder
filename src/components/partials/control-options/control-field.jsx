/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import ErrorBoundary from '../../layout/connect-layouts/connect-error-boundary';

const ControlFieldWrapper = styled.div`
  margin-bottom: 1.4rem;

  label {
    font-size: 14px;
    font-weight: 400;
    display: block;
    color: ##121212;
    margin-bottom: .825rem;
  }
`;

const ControlField = ({
  label, controlValue, controlProp, ControlComponent, setControlOption,
  min = controlFieldDefaultProps.min,
  max = controlFieldDefaultProps.max,
  options = controlFieldDefaultProps.options,
  type = controlFieldDefaultProps.type,
  index = controlFieldDefaultProps.index,
  step = controlFieldDefaultProps.step,
  increment = controlFieldDefaultProps.increment,
  subComponentProps = controlFieldDefaultProps.subComponentProps,
  isTableProp = controlFieldDefaultProps.isTableProp,
  isPropInArray = controlFieldDefaultProps.isPropInArray,
  tablePropIndex = controlFieldDefaultProps.tablePropIndex,
  textarea = controlFieldDefaultProps.textarea,
  placeholder = controlFieldDefaultProps.placeholder,
  rowInternalId = controlFieldDefaultProps.rowInternalId,
  optionText = controlFieldDefaultProps.optionText,
  disabled = controlFieldDefaultProps.disabled,
  disabledText = controlFieldDefaultProps.disabledText,
}) => (
  <ControlFieldWrapper>
    <label htmlFor={controlProp}>
      {label}
    </label>
    <ErrorBoundary
      undo
    >
      <ControlComponent
        type={type}
        controlValue={controlValue}
        controlProp={controlProp}
        setControlOption={setControlOption}
        min={min}
        max={max}
        step={step}
        options={options}
        optionText={optionText}
        index={index}
        subComponentProps={subComponentProps}
        increment={increment}
        isTableProp={isTableProp}
        isPropInArray={isPropInArray}
        tablePropIndex={tablePropIndex}
        textarea={textarea}
        placeholder={placeholder}
        rowInternalId={rowInternalId}
        disabled={disabled}
        disabledText={disabledText}
      />
    </ErrorBoundary>
  </ControlFieldWrapper>
);

const controlFieldDefaultProps = {
  min: 0,
  max: 100,
  options: [{}],
  type: '',
  index: '',
  step: 1,
  increment: false,
  subComponentProps: [{}],
  isTableProp: false,
  isPropInArray: false,
  tablePropIndex: -1,
  textarea: false,
  placeholder: '',
  rowInternalId: '',
  optionText: '',
  disabled: false,
  disabledText: '',
};

ControlField.propTypes = {
  label: PropTypes.string.isRequired,
  controlValue: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
    PropTypes.bool,
    PropTypes.array,
    PropTypes.object,
  ]).isRequired,
  controlProp: PropTypes.string.isRequired,
  ControlComponent: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(PropTypes.object),
  setControlOption: PropTypes.func.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  type: PropTypes.string,
  index: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  increment: PropTypes.bool,
  subComponentProps: PropTypes.arrayOf(PropTypes.object),
  isTableProp: PropTypes.bool,
  tablePropIndex: PropTypes.number,
  isPropInArray: PropTypes.bool,
  textarea: PropTypes.bool,
  placeholder: PropTypes.string,
  rowInternalId: PropTypes.string,
  optionText: PropTypes.string,
  disabled: PropTypes.bool,
  disabledText: PropTypes.string,
};

export default ControlField;
