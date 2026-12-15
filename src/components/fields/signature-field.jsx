/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  PageFieldWrapper, SignaturePad, LabelWrapper, SubtextWrapper,
  RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const SignatureField = ({
  ctrl,
  type,
  pdfFieldStyles = signatureFieldDefaultProps.pdfFieldStyles,
  fieldStyles = signatureFieldDefaultProps.fieldStyles,
  inRow = signatureFieldDefaultProps.inRow,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="signature"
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
            {ctrl.props.label || 'Signature'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <SignaturePad
            id={`fp-${ctrl.internal_id}`}
            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
            fieldBorder={fieldStyles.fieldBorder}
            flexGrow={!inRow && fieldStyles.sideLayout}
          />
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
            {ctrl.props.label || 'Signature'}
            {
              ctrl.props.required && (
                <>
                  {'  '}
                  (required)
                </>
              )
            }
          </Text>
          <Text
            style={[
              pdfFieldStyles.signaturePad,
              !inRow && pdfFieldStyles.sideContainers,
            ]}
            wrap={false}
          />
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

const signatureFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
};

SignatureField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
};

export default SignatureField;
