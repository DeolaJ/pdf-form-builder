/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { FiTrash } from 'react-icons/fi';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import DropdownOption from '../partials/control-options/dropdown-option';
import ListOption from '../partials/control-options/list-option';
import Button from '../partials/button';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const ColumnWrapper = styled.div`
  box-shadow: 0px 2px 12px rgba(0, 0, 0, 0.12);
  border-radius: 6px;
  padding: 1.475rem;

  > button {
    background: rgba(255, 110, 91, 0.1);
    border-radius: 2px;
    border: none;
    color: #FC260A;
    padding: .475rem 0.9rem;
    font-size: .75rem;
  }

  + div {
    margin-top: 1.1rem;
  }
`;

const HorizontalDivider = styled.div`
  width: calc(100% + 2.95rem);
  margin-bottom: 1.425rem;
  margin-left: -1.475rem;
  margin-right: -1,475rem;
  background: rgba(196, 196, 196, 0.5);
  height: .5px;
`;

const TableOptions = ({ ctrl, setControlOption }) => {
  const columnTypes = [
    { label: 'Short Text', value: 'text_input' },
    { label: 'Number', value: 'number_input' },
    { label: 'Email', value: 'email' },
    { label: 'Date & Time', value: 'datetime' },
    { label: 'Single Choice', value: 'radio_buttons' },
    { label: 'Multiple Choice', value: 'checkboxes' },
    { label: 'Smiley Rating', value: 'smiley_rating' },
    { label: 'Scale Rating', value: 'scale_rating' },
  ];

  const createColumns = () => {
    const newColumns = [];
    for (let i = 0; i < ctrl.props.columns; i += 1) {
      newColumns.push(i);
    }
    return newColumns;
  };

  return (
    <>
      <ControlFieldHeader header>
        Table Field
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

      <ControlFieldHeader>
        Table Options
      </ControlFieldHeader>

      {/* Table Border */}
      <ControlField
        label="Remove borders"
        type="text"
        controlProp="no_table_border"
        controlValue={ctrl.props.no_table_border}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
      />

      {/* Columns */}
      <ControlField
        label="Number of Columns"
        type="range"
        controlProp="columns"
        controlValue={ctrl.props.columns}
        min={1}
        max={5}
        step={1}
        setControlOption={setControlOption}
        ControlComponent={InputOption}
      />

      {/* Columns */}
      <ControlField
        label="Number of Rows"
        type="range"
        controlProp="rows"
        controlValue={ctrl.props.rows}
        min={1}
        max={15}
        step={1}
        setControlOption={setControlOption}
        ControlComponent={InputOption}
      />

      <ControlFieldHeader>
        Edit Columns
      </ControlFieldHeader>

      {
        createColumns().map((column) => (
          <ColumnWrapper key={column}>
            {/* Column Title */}
            <ControlField
              label="Column Title"
              type="text"
              index={column}
              placeholder="Enter column title"
              controlProp="column_headers"
              controlValue={ctrl.props.column_headers[column]}
              setControlOption={setControlOption}
              ControlComponent={InputOption}
              max={15}
            />

            {/* Column Type */}
            <ControlField
              label="Column Type"
              index={column}
              controlProp="column_types"
              controlValue={ctrl.props.column_types[column]}
              setControlOption={setControlOption}
              ControlComponent={DropdownOption}
              options={columnTypes}
            />

            {/* Column Width */}
            <ControlField
              label="Column Width"
              type="range"
              index={column}
              controlProp="column_widths"
              controlValue={ctrl.props.column_widths[column]}
              setControlOption={setControlOption}
              ControlComponent={InputOption}
            />

            {/* Required */}
            <ControlField
              label="Make Column Required"
              type="text"
              controlProp="required"
              index={column}
              controlValue={ctrl.table_props[column].required}
              setControlOption={setControlOption}
              ControlComponent={ToggleOption}
              isTableProp
              tablePropIndex={column}
            />

            {/* If Scale rating */}
            {
              ctrl.props.column_types[column] === 'scale_rating' && (
                <>
                  {/* Scale count */}
                  <ControlField
                    label="Scale Count"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    controlProp="scale_count"
                    index={column}
                    controlValue={ctrl.table_props[column].scale_count}
                    setControlOption={setControlOption}
                    ControlComponent={InputOption}
                    isTableProp
                    tablePropIndex={column}
                  />

                  {/* Inline */}
                  <ControlField
                    label="Make Column Field Inline"
                    controlProp="inline"
                    index={column}
                    controlValue={ctrl.table_props[column].inline}
                    setControlOption={setControlOption}
                    ControlComponent={ToggleOption}
                    isTableProp
                    tablePropIndex={column}
                  />
                </>
              )
            }

            {/* If Scale rating, Checkbox, Radio */}
            {
              (
                (ctrl.props.column_types[column] === 'scale_rating')
                || (ctrl.props.column_types[column] === 'radio_buttons')
                || (ctrl.props.column_types[column] === 'checkboxes')
              )
              && (
                <>
                  {/* Options */}
                  <ControlField
                    label="Options"
                    type="string"
                    controlProp="options"
                    index={column}
                    controlValue={ctrl.table_props[column].options}
                    setControlOption={setControlOption}
                    ControlComponent={ListOption}
                    increment={
                      (ctrl.props.column_types[column] === 'radio_buttons')
                      || (ctrl.props.column_types[column] === 'checkboxes')
                    }
                    isTableProp
                    isPropInArray
                    tablePropIndex={column}
                  />
                </>
              )
            }

            <HorizontalDivider />

            {/* Remove Column Button */}
            <Button
              className="delete-column-button"
              type="secondary icon"
              leftIcon={<FiTrash size={16} />}
              text="Remove Column"
              ariaLabel="Remove this column"
              onClick={() => setControlOption('columns', ctrl.props.columns - 1, column, true)}
            />
          </ColumnWrapper>
        ))
      }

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

TableOptions.propTypes = {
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
      operation: PropTypes.string,
      min_rows: PropTypes.number,
      max_rows: PropTypes.number,
      columns: PropTypes.number,
      rows: PropTypes.number,
      required: PropTypes.bool,
      stacked: PropTypes.bool,
      unstackable: PropTypes.bool,
      no_table_border: PropTypes.bool,
      column_headers: PropTypes.array,
      column_types: PropTypes.array,
      column_widths: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default TableOptions;
