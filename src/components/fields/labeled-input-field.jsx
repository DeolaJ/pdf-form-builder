/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  LabelWrapper, PageFieldWrapper, SubtextWrapper, LabeledWrapper, LabeledInputWrapper,
  LabeledButton, RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const LabeledInputField = ({
  ctrl,
  type,
  pdfFieldConstants = labeledInputFieldDefaultProps.pdfFieldConstants,
  pdfFieldStyles = labeledInputFieldDefaultProps.pdfFieldStyles,
  fieldStyles = labeledInputFieldDefaultProps.fieldStyles,
  inRow = labeledInputFieldDefaultProps.inRow,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="labeled-input"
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
            {ctrl.props.label || 'Labeled Input'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          {
            ctrl.props.right && !ctrl.props.left && (
              <LabeledWrapper
                flexGrow={!inRow && fieldStyles.sideLayout}
              >
                <LabeledInputWrapper
                  id={`fp-${ctrl.internal_id}`}
                  type="text"
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  flexGrow={!inRow && fieldStyles.sideLayout}
                  right
                />
                <LabeledButton
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  right
                >
                  {ctrl.props.appended_text}
                </LabeledButton>
              </LabeledWrapper>
            )
          }
          {
            ctrl.props.left && !ctrl.props.right && (
              <LabeledWrapper
                flexGrow={!inRow && fieldStyles.sideLayout}
              >
                <LabeledButton
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  left
                >
                  {ctrl.props.prepended_text}
                </LabeledButton>
                <LabeledInputWrapper
                  id={`fp-${ctrl.internal_id}`}
                  type="text"
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  left
                />
              </LabeledWrapper>
            )
          }
          {
            ctrl.props.left && ctrl.props.right && (
              <LabeledWrapper
                flexGrow={!inRow && fieldStyles.sideLayout}
              >
                <LabeledButton
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  left
                >
                  {ctrl.props.prepended_text}
                </LabeledButton>
                <LabeledInputWrapper
                  id={`fp-${ctrl.internal_id}`}
                  type="text"
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  both
                />
                <LabeledButton
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                  right
                >
                  {ctrl.props.appended_text}
                </LabeledButton>
              </LabeledWrapper>
            )
          }
          {
            !ctrl.props.left && !ctrl.props.right && (
              <LabeledWrapper
                flexGrow={!inRow && fieldStyles.sideLayout}
              >
                <LabeledInputWrapper
                  id={`fp-${ctrl.internal_id}`}
                  type="text"
                  formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                  fieldBorder={fieldStyles.fieldBorder}
                  formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  formFontSize={fieldStyles.formFontSize}
                  fieldPadding={fieldStyles.fieldPadding}
                />
              </LabeledWrapper>
            )
          }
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
            {ctrl.props.label || 'Labeled Input'}
            {
              ctrl.props.required && (
                <>
                  {'  '}
                  (required)
                </>
              )
            }
          </Text>
          {
            ctrl.props.right && !ctrl.props.left && (
              <View
                style={[
                  pdfFieldStyles.labeledWrapper,
                  !inRow && pdfFieldStyles.sideContainers,
                ]}
              >
                <Text
                  style={
                    [
                      pdfFieldStyles.field,
                      pdfFieldConstants.labeledBorderLeft,
                      pdfFieldConstants.labeledRadiusLeft,
                      pdfFieldStyles.labeledField,
                    ]
                  }
                />
                <Text
                  style={[
                    pdfFieldStyles.labeledLabel,
                    pdfFieldConstants.labeledButton,
                    pdfFieldConstants.labeledRadiusRight,
                    pdfFieldConstants.labeledBorderRight,
                  ]}
                >
                  {ctrl.props.appended_text}
                </Text>
              </View>
            )
          }
          {
            ctrl.props.left && !ctrl.props.right && (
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
                  ]}
                >
                  {ctrl.props.prepended_text}
                </Text>
                <Text
                  style={
                    [
                      pdfFieldStyles.field,
                      pdfFieldConstants.labeledRadiusRight,
                      pdfFieldConstants.labeledBorderRight,
                      pdfFieldStyles.labeledField,
                    ]
                  }
                />
              </View>
            )
          }
          {
            ctrl.props.left && ctrl.props.right && (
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
                    pdfFieldConstants.labeledRadiusLeft,
                    pdfFieldConstants.labeledBorderLeft,
                  ]}
                >
                  {ctrl.props.prepended_text}
                </Text>
                <Text
                  style={
                    [
                      pdfFieldStyles.field,
                      pdfFieldConstants.labeledRadiusLeft,
                      pdfFieldConstants.labeledRadiusRight,
                      pdfFieldConstants.labeledBorderRight,
                      pdfFieldConstants.labeledBorderLeft,
                      pdfFieldStyles.labeledField,
                    ]
                  }
                />
                <Text
                  style={[
                    pdfFieldStyles.labeledLabel,
                    pdfFieldConstants.labeledButton,
                    pdfFieldConstants.labeledRadiusRight,
                    pdfFieldConstants.labeledBorderRight,
                  ]}
                >
                  {ctrl.props.appended_text}
                </Text>
              </View>
            )
          }
          {
            !ctrl.props.left && !ctrl.props.right && (
              <View
                style={[
                  pdfFieldStyles.labeledWrapper,
                  !inRow && pdfFieldStyles.sideContainers,
                ]}
              >
                <Text
                  style={
                    [
                      pdfFieldStyles.field,
                      pdfFieldStyles.labeledField,
                    ]
                  }
                />
              </View>
            )
          }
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

const labeledInputFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
};

LabeledInputField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
};

export default LabeledInputField;
