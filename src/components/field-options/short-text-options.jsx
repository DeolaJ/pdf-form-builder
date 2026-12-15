/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const ShortTextOptions = ({ ctrl, setControlOption }) => (
  <>
    <ControlFieldHeader header>
      Short Text Field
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

ShortTextOptions.propTypes = {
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
      required: PropTypes.bool,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default ShortTextOptions;
