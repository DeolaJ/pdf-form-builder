/* eslint-disable consistent-return */
/* eslint-disable max-statements */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import { elements, canEnterRow } from '../../lib/element-lib';
import RowDropdownOption from '../partials/control-options/connect-control-options/connect-row-dropdown';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const AddRowOptions = ({ ctrl, setControlOption }) => {
  const elementsArray = Object.keys(elements);

  const optionList = (arr) => {
    const list = [];
    const arrLength = arr.length;
    for (let i = 0; i < arrLength; i += 1) {
      if (i === 0) {
        // Sets the All option
        const optionObj = {};
        optionObj.key = 'All';
        optionObj.text = 'All';
        optionObj.value = 'All';
        list.push(optionObj);
      }
      const optionObj = {};
      optionObj.key = arr[i];
      optionObj.text = elements[arr[i]].props.title;
      optionObj.value = arr[i];
      list.push(optionObj);
    }
    return list;
  };

  let elementsTypes = elementsArray.filter((type) => (
    canEnterRow(type) && type
  ));

  elementsTypes = optionList(elementsTypes);

  return (
    <>
      <ControlFieldHeader header>
        Row
      </ControlFieldHeader>

      {/* Controls */}
      <ControlField
        label="Select Field to add"
        type="text"
        controlProp="controls"
        controlValue={ctrl.props.controls}
        setControlOption={(ctrl.props.controls.length < 3) ? setControlOption : () => null}
        ControlComponent={RowDropdownOption}
        options={elementsTypes}
        rowInternalId={ctrl.internal_id}
        index={ctrl.props.controls.length}
      />
    </>
  );
};

AddRowOptions.propTypes = {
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
      title: PropTypes.string,
      controls: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default AddRowOptions;
