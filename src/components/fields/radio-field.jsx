/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  LabelWrapper, PageFieldWrapper, SelectOptionWrapper, SelectInput, SubtextWrapper,
  SelectOption, SelectLabel, OtherOptionInput, OtherOptionLabel, OtherOptionWrapper,
  RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const RadioField = ({
  ctrl = radioFieldDefaultProps.ctrl,
  type,
  inTable = radioFieldDefaultProps.inTable,
  tableCtrl = radioFieldDefaultProps.tableCtrl,
  columnIndex = radioFieldDefaultProps.columnIndex,
  rowIndex = radioFieldDefaultProps.rowIndex,
  pdfFieldConstants = radioFieldDefaultProps.pdfFieldConstants,
  pdfFieldStyles = radioFieldDefaultProps.pdfFieldStyles,
  fieldStyles = radioFieldDefaultProps.fieldStyles,
  inRow = radioFieldDefaultProps.inRow,
  tableId = radioFieldDefaultProps.tableId,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      if (inTable) {
        const options = tableCtrl.options.map((option, index) => (index));
        return (
          <PageFieldWrapper
            id={`fp-${tableId}-${rowIndex}-${columnIndex}`}
            className="radio inTable"
          >
            <SelectOptionWrapper
              inline={tableCtrl.inline}
            >
              {
                options.map((option) => (
                  <React.Fragment key={option}>
                    <SelectOption
                      inline={tableCtrl.inline}
                      style={{
                        maxWidth: tableCtrl.inline && options.length > 2 ? '31%' : null,
                        flexShrink: tableCtrl.inline && options.length > 2 ? '1' : null,
                      }}
                    >
                      <SelectInput
                        id={`fp-${tableId}-${rowIndex}-${columnIndex}-${option}`}
                        type="radio"
                        formFieldBorderColor={fieldStyles.formFieldBorderColor}
                        formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                        formFontSize={fieldStyles.formFontSize}
                      />
                      <SelectLabel
                        htmlFor={`fp-${tableId}-${rowIndex}-${columnIndex}-${option}`}
                        formColor={fieldStyles.formColor}
                        formFontSize={fieldStyles.formFontSize}
                      >
                        {tableCtrl.options[option]}
                      </SelectLabel>
                    </SelectOption>
                  </React.Fragment>
                ))
              }
            </SelectOptionWrapper>
          </PageFieldWrapper>
        );
      }

      const options = ctrl.props.options.map((option, index) => (index));
      return (
        <PageFieldWrapper
          id={`fp-${ctrl.internal_id}`}
          className="radio"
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
            {ctrl.props.label || 'Single Choice'}
            {
              ctrl.props.required && (
                <RequiredText color={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <SelectOptionWrapper
            inline={ctrl.props.inline}
            flexGrow={!inRow && fieldStyles.sideLayout}
          >
            {
              options.map((option) => (
                <React.Fragment key={option}>
                  <SelectOption
                    inline={ctrl.props.inline}
                    style={{
                      maxWidth: ctrl.props.inline && options.length > 2 ? '31%' : null,
                      flexShrink: ctrl.props.inline && options.length > 2 ? '1' : null,
                    }}
                  >
                    <SelectInput
                      id={`fp-${ctrl.internal_id}-${option}`}
                      type="radio"
                      formFieldBorderColor={fieldStyles.formFieldBorderColor}
                      formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                      formFontSize={fieldStyles.formFontSize}
                    />
                    <SelectLabel
                      htmlFor={`fp-${ctrl.internal_id}-${option}`}
                      formColor={fieldStyles.formColor}
                      formFontSize={fieldStyles.formFontSize}
                    >
                      {ctrl.props.options[option]}
                    </SelectLabel>
                  </SelectOption>
                </React.Fragment>
              ))
            }
            {
              ctrl.props.other.enabled && (
                <OtherOptionWrapper>
                  <OtherOptionLabel
                    htmlFor={`fp-${ctrl.internal_id}-other`}
                    formColor={fieldStyles.formColor}
                    formFontSize={fieldStyles.formFontSize}
                  >
                    Other
                  </OtherOptionLabel>
                  <OtherOptionInput
                    id={`fp-${ctrl.internal_id}-other`}
                    type="text"
                    fieldPadding={fieldStyles.fieldPadding}
                    fieldBorder={fieldStyles.fieldBorder}
                    formFontSize={fieldStyles.formFontSize}
                    formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                    formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                  />
                </OtherOptionWrapper>
              )
            }
          </SelectOptionWrapper>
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
        const options = tableCtrl.options.map((option, index) => (index));
        return (
          <View
            style={[
              pdfFieldStyles.viewWrapperNoSide,
              { marginBottom: '0' },
            ]}
          >
            <View
              style={
                tableCtrl.inline
                  ? pdfFieldConstants.selectWrapperInline
                  : pdfFieldConstants.selectWrapper
              }
            >
              {
                options.map((option, index) => (
                  <React.Fragment key={option}>
                    <View
                      style={[
                        pdfFieldConstants.selectOption,
                        (index > 0) && !tableCtrl.inline && {
                          marginTop: '15px',
                        },
                        tableCtrl.inline && {
                          paddingRight: '4px',
                          minWidth: '30%',
                          maxWidth: options.length > 2 ? '31%' : null,
                          flexShrink: options.length > 2 ? '1' : null,
                          marginTop: '0',
                          marginBottom: '12px',
                        },
                      ]}
                      wrap={false}
                    >
                      <Text
                        style={pdfFieldStyles.radio}
                      />
                      <Text
                        style={[pdfFieldStyles.miniLabel, pdfFieldConstants.selectOptionLabel]}
                      >
                        {tableCtrl.options[option]}
                      </Text>
                    </View>
                  </React.Fragment>
                ))
              }
            </View>
          </View>
        );
      }

      const options = ctrl.props.options.map((option, index) => (index));
      return (
        <View
          style={[
            inRow ? pdfFieldStyles.viewWrapperNoSide : pdfFieldStyles.viewWrapper,
          ]}
        >
          <Text
            style={inRow ? pdfFieldStyles.labelNoSide : pdfFieldStyles.label}
          >
            {ctrl.props.label || 'Single Choice'}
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
              ctrl.props.inline
                ? pdfFieldConstants.selectWrapperInline
                : pdfFieldConstants.selectWrapper,
              !inRow && pdfFieldStyles.sideContainers,
            ]}
          >
            {
              options.map((option, index) => (
                <View
                  style={[
                    pdfFieldConstants.selectOption,
                    (index > 0) && !ctrl.props.inline && {
                      marginTop: '15px',
                    },
                    ctrl.props.inline && {
                      paddingRight: '4px',
                      minWidth: '30%',
                      maxWidth: options.length > 2 ? '31%' : null,
                      flexShrink: options.length > 2 ? '1' : null,
                      marginTop: '0',
                      marginBottom: '12px',
                    },
                  ]}
                  wrap={false}
                  key={option}
                >
                  <Text
                    style={pdfFieldStyles.radio}
                  />
                  <Text
                    style={[pdfFieldStyles.miniLabel, pdfFieldConstants.selectOptionLabel]}
                  >
                    {ctrl.props.options[option]}
                  </Text>
                </View>
              ))
            }
          </View>
          {
            ctrl.props.other.enabled && (
              <View
                style={[
                  pdfFieldConstants.otherOptionWrapper,
                  !inRow && pdfFieldStyles.sideContainers,
                  !inRow && pdfFieldStyles.otherOptionSide,
                ]}
                wrap={false}
              >
                <Text
                  style={[pdfFieldStyles.miniLabel, pdfFieldConstants.otherOptionLabel]}
                >
                  Other
                </Text>
                <Text
                  style={[
                    pdfFieldStyles.field,
                    pdfFieldConstants.otherOptionField,
                  ]}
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

const radioFieldDefaultProps = {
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
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
  tableId: '',
};

RadioField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType),
  type: PropTypes.string.isRequired,
  inTable: PropTypes.bool,
  tableCtrl: PropTypes.shape({
    label: PropTypes.string,
    title: PropTypes.string,
    subtext: PropTypes.string,
    required: PropTypes.bool,
    shuffle_options: PropTypes.bool,
    inline: PropTypes.bool,
    weights: PropTypes.array,
    options: PropTypes.array,
    other: PropTypes.object,
  }),
  columnIndex: PropTypes.number,
  rowIndex: PropTypes.number,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
  tableId: PropTypes.string,
};

export default RadioField;
