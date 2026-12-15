/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  LabelWrapper, PageFieldWrapper, InputWrapper, SubtextWrapper,
  RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const NumberField = ({
  ctrl = numberFieldDefaultProps.ctrl,
  type,
  inTable = numberFieldDefaultProps.inTable,
  columnIndex = numberFieldDefaultProps.columnIndex,
  rowIndex = numberFieldDefaultProps.rowIndex,
  pdfFieldStyles = numberFieldDefaultProps.pdfFieldStyles,
  fieldStyles = numberFieldDefaultProps.fieldStyles,
  inRow = numberFieldDefaultProps.inRow,
  tableId = numberFieldDefaultProps.tableId,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      if (inTable) {
        return (
          <PageFieldWrapper
            className="number inTable"
          >
            <InputWrapper
              id={`fp-${tableId}-${rowIndex}-${columnIndex}`}
              type="number"
              pattern="[0-9]+(\.[0-9]+)?"
              formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
              fieldBorder={fieldStyles.fieldBorder}
              formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
              formFontSize={fieldStyles.formFontSize}
              fieldPadding={fieldStyles.fieldPadding}
            />
          </PageFieldWrapper>
        );
      }
      return (
        <PageFieldWrapper
          className="number"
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
            {ctrl.props.label || 'Number'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <InputWrapper
            id={`fp-${ctrl.internal_id}`}
            type="number"
            pattern="[0-9]+(\.[0-9]+)?"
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
      if (inTable) {
        return (
          <View
            style={[
              pdfFieldStyles.viewWrapperNoSide,
              { marginBottom: '0' },
            ]}
            wrap={false}
          >
            <Text
              style={[pdfFieldStyles.field, pdfFieldStyles.miniField]}
            />
          </View>
        );
      }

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
            {ctrl.props.label || 'Number'}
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
              pdfFieldStyles.field,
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

const numberFieldDefaultProps = {
  inTable: false,
  columnIndex: -1,
  rowIndex: -1,
  ctrl: {
    type: '',
    internal_id: '',
    display_id: '',
    formattedValue: '',
    is_row: false,
    table_props: [],
    value: '',
    validationError: '',
    props: {},
  },
  tableCtrl: {},
  pdfFieldStyles: pdfFieldStylesDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
  tableId: '',
};

NumberField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType),
  type: PropTypes.string.isRequired,
  inTable: PropTypes.bool,
  tableCtrl: PropTypes.shape({
    label: PropTypes.string,
    title: PropTypes.string,
    placeholder: PropTypes.string,
    subtext: PropTypes.string,
    required: PropTypes.bool,
  }),
  rowIndex: PropTypes.number,
  columnIndex: PropTypes.number,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
  tableId: PropTypes.string,
};

export default NumberField;
