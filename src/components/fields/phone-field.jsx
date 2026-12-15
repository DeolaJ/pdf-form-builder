/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  SubtextWrapper, PageFieldWrapper, LabelWrapper, PhoneWrapper,
  PhoneButton, PhoneInput, RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const PhoneField = ({
  ctrl,
  type,
  pdfFieldStyles = phoneFieldDefaultProps.pdfFieldStyles,
  pdfFieldConstants = phoneFieldDefaultProps.pdfFieldConstants,
  fieldStyles = phoneFieldDefaultProps.fieldStyles,
  inRow = phoneFieldDefaultProps.inRow,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="phone"
          sideLayout={!inRow && fieldStyles.sideLayout}
          inRow={inRow}
        >
          <LabelWrapper
            htmlFor={`fp-${ctrl.internal_id}`}
            formColor={fieldStyles.formColor}
            labelTransform={fieldStyles.labelTransform}
            formFontSize={fieldStyles.formFontSize}
            sideLayout={!inRow && fieldStyles.sideLayout}
          >
            {ctrl.props.label || 'Phone Number'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <PhoneWrapper
            flexGrow={!inRow && fieldStyles.sideLayout}
          >
            <PhoneButton
              type="button"
              formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
              fieldBorder={fieldStyles.fieldBorder}
              formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
              formFontSize={fieldStyles.formFontSize}
              fieldPadding={fieldStyles.fieldPadding}
            >
              {ctrl.props.phone_default_code}
            </PhoneButton>
            <PhoneInput
              id={`fp-${ctrl.internal_id}`}
              type="text"
              formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
              fieldBorder={fieldStyles.fieldBorder}
              formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
              formFontSize={fieldStyles.formFontSize}
              fieldPadding={fieldStyles.fieldPadding}
            />
          </PhoneWrapper>
          <SubtextWrapper
            sideLayout={!inRow && fieldStyles.sideLayout}
          >
            {ctrl.props.subtext || (!inPDF ? '*Descriptive text' : '')}
          </SubtextWrapper>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View
          style={[
            inRow ? pdfFieldStyles.viewWrapperNoSide : pdfFieldStyles.viewWrapper,
          ]}
          wrap={false}
        >
          <Text
            style={inRow ? pdfFieldStyles.labelNoSide : pdfFieldStyles.label}
          >
            {ctrl.props.label || 'Phone Number'}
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
            style={[
              pdfFieldStyles.labeledWrapper,
              !inRow && pdfFieldStyles.sideContainers,
            ]}
          >
            <Text
              style={[
                pdfFieldStyles.labeledLabel,
                pdfFieldConstants.labeledButton,
                pdfFieldConstants.labeledBorderLeft,
                pdfFieldConstants.labeledRadiusLeft,
                pdfFieldConstants.phoneCode,
              ]}
            >
              {ctrl.props.phone_default_code}
            </Text>
            <Text
              style={[
                pdfFieldStyles.field,
                pdfFieldConstants.labeledRadiusRight,
                pdfFieldConstants.labeledBorderRight,
                pdfFieldStyles.labeledField,
              ]}
            />
          </View>
          <Text
            style={inRow ? pdfFieldStyles.subtextNoSide : pdfFieldStyles.subtext}
          >
            {ctrl.props.subtext}
          </Text>
        </View>
      );
    }

    default: return null;
  }
};

const phoneFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
};

PhoneField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
};

export default PhoneField;
