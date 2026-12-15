/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

// eslint-disable-next-line arrow-body-style
const PhoneOptions = ({ ctrl, setControlOption }) => (
  <>
    <ControlFieldHeader header>
      Phone Field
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

    {/* Phone Default Code */}
    <ControlField
      label="Country Code"
      type="text"
      placeholder="Enter country code"
      controlProp="phone_default_code"
      controlValue={ctrl.props.phone_default_code}
      setControlOption={setControlOption}
      ControlComponent={InputOption}
      max={4}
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

PhoneOptions.propTypes = {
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
      phone_default_code: PropTypes.string,
      required: PropTypes.bool,
      phone_codes_limit: PropTypes.bool,
      phone_valid_codes: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default PhoneOptions;
