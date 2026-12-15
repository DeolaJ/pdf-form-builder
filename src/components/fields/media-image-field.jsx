/* eslint-disable max-lines-per-function */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { View, Image } from '@react-pdf/renderer';
import {
  MediaImage, PageFieldWrapper,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const MediaImageField = ({
  ctrl,
  type,
  pdfFieldConstants = mediaImageFieldDefaultProps.pdfFieldConstants,
  pdfFieldStyles = mediaImageFieldDefaultProps.pdfFieldStyles,
}) => {
  const defaultPlacement = `${ctrl.props.placement}Media`;
  const defaultSize = `${ctrl.props.image_size}Media`;
  const [placement, setPlacement] = useState(defaultPlacement);
  const [imageSize, setImageSize] = useState(defaultSize);

  useEffect(() => {
    const newPlacement = `${ctrl.props.placement}Media`;
    setPlacement(newPlacement);
  }, [ctrl.props.placement]);

  useEffect(() => {
    const newSize = `${ctrl.props.image_size}Media`;
    setImageSize(newSize);
  }, [ctrl.props.image_size]);

  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="media-image"
        >
          <MediaImage
            placement={placement}
            imageSize={imageSize}
            filled={ctrl.props.upload_image.length > 0}
          >
            <img
              src={ctrl.props.upload_image || '/images/sample-image.png'}
              alt="media"
            />
          </MediaImage>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View
          style={[
            pdfFieldStyles.viewWrapperNoSide,
            { paddingBottom: '25px' },
          ]}
          wrap={false}
        >
          <View
            style={[
              pdfFieldConstants[placement],
              pdfFieldConstants[imageSize],
              (imageSize !== 'largeMedia') && pdfFieldConstants[`${placement}${imageSize}`],
            ]}
          >
            <Image
              src={ctrl.props.upload_image || '/images/sample-image.png'}
              style={pdfFieldConstants.mediaImage}
            />
          </View>
        </View>
      );
    }

    default: return null;
  }
};

const mediaImageFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
};

MediaImageField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
};

export default MediaImageField;
