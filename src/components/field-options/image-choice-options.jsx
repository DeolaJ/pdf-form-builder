/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import InputOption from '../partials/control-options/input-option';
import ToggleOption from '../partials/control-options/toggle-option';
import GroupOption from '../partials/control-options/group-option';
import DropdownOption from '../partials/control-options/dropdown-option';
import UploaderOption from '../partials/control-options/uploader-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const ImageChoiceOptions = ({ ctrl, setControlOption }) => {
  const imageSizeOptions = [
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' },
  ];

  return (
    <>
      <ControlFieldHeader header>
        Image Choice Field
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

      {/* Image size */}
      <ControlField
        label="Select Image Size"
        controlProp="image_size"
        controlValue={ctrl.props.image_size}
        setControlOption={setControlOption}
        ControlComponent={DropdownOption}
        options={imageSizeOptions}
      />

      {/* Required */}
      <ControlField
        label="Show Choice Labels"
        type="text"
        controlProp="show_labels"
        controlValue={ctrl.props.show_labels}
        setControlOption={setControlOption}
        ControlComponent={ToggleOption}
      />

      {/* Image Options */}
      <ControlFieldHeader>
        Image Choice
      </ControlFieldHeader>

      <ControlField
        label="Options"
        type="string"
        controlProp="options"
        controlValue={ctrl.props.options}
        setControlOption={setControlOption}
        ControlComponent={GroupOption}
        increment
        subComponentProps={[
          {
            label: 'Option Label',
            type: 'text',
            controlProp: 'options',
            placeholder: 'Enter option label',
            controlValue: ctrl.props.options || 'Option',
            ControlComponent: InputOption,
          },
          {
            label: 'Upload Image',
            type: 'text',
            controlProp: 'images',
            controlValue: ctrl.props.images,
            ControlComponent: UploaderOption,
          },
        ]}
      />

      {/* Inline */}
      <ControlField
        label="Make Field Inline"
        type="text"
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
};

ImageChoiceOptions.propTypes = {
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
      rating_type: PropTypes.string,
      image_size: PropTypes.string,
      image_url: PropTypes.string,
      required: PropTypes.bool,
      shuffle_options: PropTypes.bool,
      inline: PropTypes.bool,
      show_labels: PropTypes.bool,
      weights: PropTypes.array,
      images: PropTypes.array,
      options: PropTypes.array,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default ImageChoiceOptions;
