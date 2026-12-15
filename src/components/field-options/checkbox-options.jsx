/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import ListOption from '../partials/control-options/list-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const CheckboxOption = ({ ctrl, setControlOption }) => (
  <>
    <ControlFieldHeader header>
      Multiple Choice Field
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

    {/* Options */}
    <ControlField
      label="Options"
      type="string"
      controlProp="options"
      placeholder="Enter option text"
      controlValue={ctrl.props.options}
      setControlOption={setControlOption}
      ControlComponent={ListOption}
      increment
      min={1}
    />

    {/* Other option */}
    <ControlField
      label="Enable 'Other' option"
      controlProp="other"
      index="enabled"
      controlValue={ctrl.props.other.enabled}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />

    {/* Inline */}
    <ControlField
      label="Make Field Inline"
      controlProp="inline"
      controlValue={ctrl.props.inline}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />

    {/* Required */}
    <ControlField
      label="Make Field Required"
      type="text"
      controlProp="required"
      controlValue={ctrl.props.required}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />
  </>
);

CheckboxOption.propTypes = {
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
      subtext: PropTypes.string,
      required: PropTypes.bool,
      shuffle_options: PropTypes.bool,
      inline: PropTypes.bool,
      weights: PropTypes.array,
      options: PropTypes.array,
      other: PropTypes.object,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default CheckboxOption;
