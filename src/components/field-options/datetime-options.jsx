/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import DropdownOption from '../partials/control-options/dropdown-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const DatetimeOptions = ({ ctrl, setControlOption }) => {
  const modeOptions = [
    { label: 'Single', value: 'single' },
    { label: 'Range', value: 'range' },
  ];
  return (
    <>
      <ControlFieldHeader header>
        Date &amp; Time Field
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

      {/* Datetime field mode */}
      <ControlField
        label="Date Type"
        controlProp="mode"
        controlValue={ctrl.props.mode}
        setControlOption={setControlOption}
        ControlComponent={DropdownOption}
        options={modeOptions}
      />

      {/* Time Section */}
      <ControlField
        label="Time Section"
        type="text"
        controlProp="time_section"
        controlValue={ctrl.props.time_section}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
        disabled={!ctrl.props.day_section && !ctrl.props.month_section && !ctrl.props.year_section}
        disabledText="Select at least 1 Datetime option"
      />

      {/* Day Section */}
      <ControlField
        label="Day Section"
        type="text"
        controlProp="day_section"
        controlValue={ctrl.props.day_section}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
        disabled={!ctrl.props.time_section && !ctrl.props.month_section && !ctrl.props.year_section}
        disabledText="Select at least 1 Datetime option"
      />

      {/* Month Section */}
      <ControlField
        label="Month Section"
        type="text"
        controlProp="month_section"
        controlValue={ctrl.props.month_section}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
        disabled={!ctrl.props.time_section && !ctrl.props.day_section && !ctrl.props.year_section}
        disabledText="Select at least 1 Datetime option"
      />

      {/* Year Section */}
      <ControlField
        label="Year Section"
        type="text"
        controlProp="year_section"
        controlValue={ctrl.props.year_section}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
        disabled={!ctrl.props.time_section && !ctrl.props.day_section && !ctrl.props.month_section}
        disabledText="Select at least 1 Datetime option"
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
};

DatetimeOptions.propTypes = {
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
      mode: PropTypes.string,
      date_format: PropTypes.string,
      min_date: PropTypes.string,
      max_date: PropTypes.string,
      min_time: PropTypes.string,
      max_time: PropTypes.string,
      required: PropTypes.bool,
      past: PropTypes.bool,
      time_section: PropTypes.bool,
      day_section: PropTypes.bool,
      month_section: PropTypes.bool,
      year_section: PropTypes.bool,
      future: PropTypes.bool,
      now: PropTypes.bool,
      disabled_days: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default DatetimeOptions;
