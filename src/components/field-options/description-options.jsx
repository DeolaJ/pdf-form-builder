/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import DropdownOption from '../partials/control-options/dropdown-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const DescriptionOptions = ({ ctrl, setControlOption }) => {
  const alignmentOptions = [
    { label: 'Left', value: 'left' },
    { label: 'Center', value: 'center' },
    { label: 'Right', value: 'right' },
  ];

  return (
    <>
      <ControlFieldHeader header>
        Description Field
      </ControlFieldHeader>

      {/* Text */}
      <ControlField
        label="Description Text"
        type="text"
        controlProp="text"
        placeholder="Enter text"
        controlValue={ctrl.props.text}
        setControlOption={setControlOption}
        ControlComponent={InputOption}
        textarea
        max={2500}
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

DescriptionOptions.propTypes = {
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
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default DescriptionOptions;
