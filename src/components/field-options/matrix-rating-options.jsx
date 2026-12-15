/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import ListOption from '../partials/control-options/list-option';
import DropdownOption from '../partials/control-options/dropdown-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const MatrixRatingOptions = ({ ctrl, setControlOption }) => {
  const ratingTypes = [
    { label: 'Radio', value: 'radio' },
    { label: 'Star', value: 'star' },
  ];

  return (
    <>
      <ControlFieldHeader header>
        Likert Table Field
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

      {/* Column Rating Type */}
      <ControlField
        label="Rating Type"
        controlProp="rating_type"
        controlValue={ctrl.props.rating_type}
        setControlOption={setControlOption}
        ControlComponent={DropdownOption}
        options={ratingTypes}
      />

      {/* Matrix Table Border */}
      <ControlField
        label="Remove borders"
        type="text"
        controlProp="no_table_border"
        controlValue={ctrl.props.no_table_border}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
      />

      <ControlFieldHeader>
        Edit Rows and Columns
      </ControlFieldHeader>

      {/* Column titles */}
      <ControlField
        label="Columns titles"
        type="string"
        controlProp="column_headers"
        placeholder="Enter column title"
        optionText="Column title"
        controlValue={ctrl.props.column_headers}
        setControlOption={setControlOption}
        ControlComponent={ListOption}
        increment
        min={1}
        max={6}
      />

      {/* Row text */}
      <ControlField
        label="Row Text"
        type="string"
        controlProp="row_headers"
        placeholder="Enter row text"
        optionText="Row text"
        controlValue={ctrl.props.row_headers}
        setControlOption={setControlOption}
        ControlComponent={ListOption}
        increment
        min={1}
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

MatrixRatingOptions.propTypes = {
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
      rating_type: PropTypes.string,
      columns: PropTypes.number,
      rows: PropTypes.number,
      required: PropTypes.bool,
      stacked: PropTypes.bool,
      unstackable: PropTypes.bool,
      no_table_border: PropTypes.bool,
      column_headers: PropTypes.array,
      column_types: PropTypes.array,
      row_headers: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default MatrixRatingOptions;
