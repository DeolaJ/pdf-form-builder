/* eslint-disable react/jsx-fragments */
/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Text, View, Image } from '@react-pdf/renderer';
import {
  LabelWrapper, PageFieldWrapper, ImageChoiceOptionWrapper, SelectInput,
  SelectLabel, ImageChoice, ImageChoiceWrapper, SubtextWrapper, RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const ImageChoiceField = ({
  ctrl,
  type,
  pdfFieldStyles = imageChoiceFieldDefaultProps.pdfFieldStyles,
  pdfFieldConstants = imageChoiceFieldDefaultProps.pdfFieldConstants,
  fieldStyles = imageChoiceFieldDefaultProps.fieldStyles,
}) => {
  const defaultImageSize = `${ctrl.props.image_size}Image`;
  const [imageSize, setImageSize] = useState(defaultImageSize);

  useEffect(() => {
    const newImageSize = `${ctrl.props.image_size}Image`;
    setImageSize(newImageSize);
  }, [ctrl.props.image_size]);

  const options = ctrl.props.options.map((option, index) => (index));
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          id={`fp-${ctrl.internal_id}`}
          className="image-choice"
        >
          <LabelWrapper
            htmlFor={`fp-${ctrl.internal_id}`}
            formColor={fieldStyles.formColor}
            labelTransform={fieldStyles.labelTransform}
            formFontSize={fieldStyles.formFontSize}
          >
            {ctrl.props.label || 'Image Choice'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <ImageChoiceWrapper
            inline={ctrl.props.inline}
          >
            {
              options.map((option) => (
                <ImageChoice
                  key={option}
                  inline={ctrl.props.inline}
                  style={{
                    maxWidth: ctrl.props.inline && options.length > 2 ? '31%' : null,
                    flexShrink: ctrl.props.inline && options.length > 2 ? '1' : null,
                  }}
                >
                  <SelectInput
                    id={`fp-${ctrl.internal_id}-${option}`}
                    type={ctrl.props.rating_type === 'radio' ? 'radio' : 'checkbox'}
                    formFieldBorderColor={fieldStyles.formFieldBorderColor}
                    formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                    formFontSize={fieldStyles.formFontSize}
                  />
                  <ImageChoiceOptionWrapper
                    imageSize={imageSize}
                  >
                    {
                      ctrl.props.show_labels && (
                        <SelectLabel
                          htmlFor={`fp-${ctrl.internal_id}${option}`}
                          formColor={fieldStyles.formColor}
                          formFontSize={fieldStyles.formFontSize}
                        >
                          {ctrl.props.options[option]}
                        </SelectLabel>
                      )
                    }
                    <img
                      src={ctrl.props.images[option] || '/images/sample-image.png'}
                      id={`fp-${ctrl.internal_id}${option}`}
                      alt="associated option"
                      className={ctrl.props.image_size}
                    />
                  </ImageChoiceOptionWrapper>
                </ImageChoice>
              ))
            }
          </ImageChoiceWrapper>
          <SubtextWrapper>
            {ctrl.props.subtext || (!inPDF ? '*Descriptive text' : '')}
          </SubtextWrapper>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View style={pdfFieldStyles.viewWrapperNoSide}>
          <Text
            style={pdfFieldStyles.labelNoSide}
          >
            {ctrl.props.label || 'Image Choice'}
            {
              ctrl.props.required && (
                <>
                  {'  '}
                  (required)
                </>
              )
            }
          </Text>
          <View
            style={
              ctrl.props.inline
                ? pdfFieldConstants.imageChoiceInlineWrapper
                : pdfFieldConstants.imageChoiceWrapper
            }
          >
            {
              options.map((option, index) => (
                <React.Fragment key={option}>
                  <View
                    style={[
                      pdfFieldConstants.imageChoice,
                      (index > 0) && !ctrl.props.inline && {
                        marginTop: '16px',
                      },
                      index === (options.length - 1) && {
                        marginBottom: '0',
                      },
                      ctrl.props.inline && {
                        flex: 1,
                        paddingRight: '4px',
                        minWidth: '30%',
                        maxWidth: options.length > 2 ? '31%' : null,
                        flexShrink: options.length > 2 ? '1' : null,
                      },
                    ]}
                    wrap={false}
                  >
                    <Text
                      style={[
                        pdfFieldConstants.imageChoiceRating,
                        (ctrl.props.rating_type === 'radio') ? pdfFieldStyles.radio : pdfFieldStyles.checkbox,
                      ]}
                    />
                    <View
                      style={[
                        pdfFieldConstants.imageChoiceOptionWrapper,
                        index === (options.length - 1) && {
                          marginBottom: '10px',
                        },
                      ]}
                    >
                      {
                        ctrl.props.show_labels && (
                          <Text
                            style={[pdfFieldStyles.miniLabel, pdfFieldConstants.imageChoiceLabel]}
                          >
                            {ctrl.props.options[option]}
                          </Text>
                        )
                      }
                      <Image
                        style={[
                          // pdfFieldConstants.imageChoiceOption,
                          imageSize && !ctrl.props.inline && pdfFieldConstants[imageSize],
                        ]}
                        src={ctrl.props.images[option] || '/images/sample-image.png'}
                      />
                    </View>
                  </View>
                </React.Fragment>
              ))
            }
          </View>
          <Text
            style={pdfFieldStyles.subtextNoSide}
          >
            {ctrl.props.subtext}
          </Text>
        </View>
      );
    }

    default: return null;
  }
};

const imageChoiceFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
};

ImageChoiceField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default ImageChoiceField;
