/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import ListOption from '../partials/control-options/list-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const ScaleRatingOptions = ({ ctrl, setControlOption }) => (
  <>
    <ControlFieldHeader header>
      Scale Rating Field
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

    {/* Scale count */}
    <ControlField
      label="Scale Count"
      type="range"
      min={1}
      max={10}
      step={1}
      controlProp="scale_count"
      controlValue={ctrl.props.scale_count}
      setControlOption={setControlOption}
      ControlComponent={InputOption}
    />

    {/* Scale options */}
    <ControlField
      label="Scale Labels"
      type="string"
      controlProp="options"
      controlValue={ctrl.props.options}
      setControlOption={setControlOption}
      ControlComponent={ListOption}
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
      controlProp="required"
      controlValue={ctrl.props.required}
      setControlOption={setControlOption}
      ControlComponent={ToggleOption}
    />
  </>
);

ScaleRatingOptions.propTypes = {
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
      scale_count: PropTypes.number,
      required: PropTypes.bool,
      inline: PropTypes.bool,
      weights: PropTypes.array,
      options: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default ScaleRatingOptions;
