/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const LabeledInputOptions = ({ ctrl, setControlOption }) => (
  <>
    <ControlFieldHeader header>
      Labeled Input Field
    </ControlFieldHeader>

    {/* Label */}
    <ControlField
      label="Title"
      type="text"
      controlProp="label"
      placeholder="Enter title"
      controlValue={ctrl.props.label}
      setControlOption={setControlOption}
      ControlComponent={InputOption}
    />

    {/* Subtext */}
    <ControlField
      label="Help Text"
      type="text"
      controlProp="subtext"
      placeholder="Enter help text"
      controlValue={ctrl.props.subtext}
      setControlOption={setControlOption}
      ControlComponent={InputOption}
    />

    {/* Left */}
    <ControlField
      label="Enable Prefix"
      type="text"
      controlProp="left"
      controlValue={ctrl.props.left}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />

    {/* Right labeled */}
    <ControlField
      label="Enable Suffix"
      controlProp="right"
      controlValue={ctrl.props.right}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />

    {/* Prepended text */}
    <ControlField
      label="Prefix Text"
      type="text"
      controlProp="prepended_text"
      placeholder="Enter prefix text"
      max={10}
      controlValue={ctrl.props.prepended_text}
      setControlOption={setControlOption}
      ControlComponent={InputOption}
    />

    {/* Appended text */}
    <ControlField
      label="Suffix Text"
      type="text"
      controlProp="appended_text"
      placeholder="Enter suffix text"
      max={10}
      controlValue={ctrl.props.appended_text}
      setControlOption={setControlOption}
      ControlComponent={InputOption}
    />

    {/* Required */}
    <ControlField
      label="Make Field Required"
      controlProp="required"
      controlValue={ctrl.props.required}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />
  </>
);

LabeledInputOptions.propTypes = {
  ctrl: PropTypes.shape({
    type: PropTypes.string,
    internal_id: PropTypes.string,
    display_id: PropTypes.string,
    formattedValue: PropTypes.string,
    is_row: PropTypes.bool,
    table_props: PropTypes.array,
    value: PropTypes.string,
    validationError: '',
    props: PropTypes.shape({
      label: PropTypes.string,
      title: PropTypes.string,
      placeholder: PropTypes.string,
      subtext: PropTypes.string,
      appended_text: PropTypes.string,
      prepended_text: PropTypes.string,
      required: PropTypes.bool,
      left: PropTypes.bool,
      right: PropTypes.bool,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default LabeledInputOptions;
