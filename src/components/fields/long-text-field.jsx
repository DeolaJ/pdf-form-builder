/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  LabelWrapper, PageFieldWrapper, LongTextInput, SubtextWrapper,
  RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const LongTextField = ({
  ctrl,
  type,
  pdfFieldStyles = longTextFieldDefaultProps.pdfFieldStyles,
  fieldStyles = longTextFieldDefaultProps.fieldStyles,
  inRow = longTextFieldDefaultProps.inRow,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="long-text"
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
            {ctrl.props.label || 'Long Text'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <LongTextInput
            id={`fp-${ctrl.internal_id}`}
            type="text"
            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
            fieldBorder={fieldStyles.fieldBorder}
            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
            formFontSize={fieldStyles.formFontSize}
            fieldPadding={fieldStyles.fieldPadding}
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
            {ctrl.props.label || 'Long Text'}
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
              pdfFieldStyles.field,
              { maxWidth: '100%', height: '80px' },
              !inRow && pdfFieldStyles.sideContainers,
            ]}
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

const longTextFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
};

LongTextField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
};

export default LongTextField;
