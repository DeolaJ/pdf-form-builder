/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import DropdownOption from '../partials/control-options/dropdown-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const SectionHeaderOptions = ({ ctrl, setControlOption }) => {
  const alignmentOptions = [
    { label: 'Left', value: 'left' },
    { label: 'Center', value: 'center' },
    { label: 'Right', value: 'right' },
  ];

  return (
    <>
      <ControlFieldHeader header>
        Section Header Field
      </ControlFieldHeader>

      {/* Text */}
      <ControlField
        label="Header Text"
        type="text"
        controlProp="text"
        placeholder="Enter header text"
        controlValue={ctrl.props.text}
        setControlOption={setControlOption}
        ControlComponent={InputOption}
        textarea
        max={500}
      />

      {/* Divider */}
      <ControlField
        label="Add Divider"
        controlProp="divider"
        controlValue={ctrl.props.divider}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
      />

      {/* Text Alignment */}
      <ControlField
        label="Text Alignment"
        type="text"
        controlProp="alignment"
        controlValue={ctrl.props.alignment}
        setControlOption={setControlOption}
        ControlComponent={DropdownOption}
        options={alignmentOptions}
      />
    </>
  );
};

SectionHeaderOptions.propTypes = {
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
      text: PropTypes.string,
      title: PropTypes.string,
      alignment: PropTypes.string,
      divider: PropTypes.bool,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default SectionHeaderOptions;
