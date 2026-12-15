/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ControlField from '../partials/control-options/control-field';
import DropdownOption from '../partials/control-options/dropdown-option';
import UploaderOption from '../partials/control-options/uploader-option';
import ControlFieldHeader from '../partials/control-options/control-field-header';

const MediaImageOptions = ({ ctrl, setControlOption }) => {
  const imageSizeOptions = [
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' },
  ];
  const placementOptions = [
    { label: 'Left', value: 'left' },
    { label: 'Center', value: 'center' },
    { label: 'Right', value: 'right' },
  ];

  return (
    <>
      <ControlFieldHeader header>
        Media Image Field
      </ControlFieldHeader>

      {/* Upload Image */}
      <ControlField
        label="Upload Image"
        type="text"
        controlProp="upload_image"
        controlValue={ctrl.props.upload_image}
        setControlOption={setControlOption}
        ControlComponent={UploaderOption}
      />

      {/* Image Placement */}
      <ControlField
        label="Image Alignment"
        type="text"
        controlProp="placement"
        controlValue={ctrl.props.placement}
        setControlOption={setControlOption}
        ControlComponent={DropdownOption}
        options={placementOptions}
      />

      {/* Image size */}
      <ControlField
        label="Image Size"
        type="text"
        controlProp="image_size"
        controlValue={ctrl.props.image_size}
        setControlOption={setControlOption}
        ControlComponent={DropdownOption}
        options={imageSizeOptions}
      />
    </>
  );
};

MediaImageOptions.propTypes = {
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
      image_url: PropTypes.string,
      image_size: PropTypes.string,
      title: PropTypes.string,
      upload_image: PropTypes.string,
      placement: PropTypes.string,
    }),
  }).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default MediaImageOptions;
