/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  LabelWrapper, PageFieldWrapper, InputWrapper, DateRangeField, SubtextWrapper,
  DateRangeLabel, DateRangeWrapper, RequiredText, DateLabel, DateLabelWrapper,
  DateTypeWrapper,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const DatetimeField = ({
  ctrl = datetimeFieldDefaultProps.ctrl,
  type,
  inTable = datetimeFieldDefaultProps.inTable,
  columnIndex = datetimeFieldDefaultProps.columnIndex,
  rowIndex = datetimeFieldDefaultProps.rowIndex,
  pdfFieldConstants = datetimeFieldDefaultProps.pdfFieldConstants,
  pdfFieldStyles = datetimeFieldDefaultProps.pdfFieldStyles,
  fieldStyles = datetimeFieldDefaultProps.fieldStyles,
  inRow = datetimeFieldDefaultProps.inRow,
  tableId = datetimeFieldDefaultProps.tableId,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      if (inTable) {
        return (
          <PageFieldWrapper
            className="datetime inTable"
          >
            <InputWrapper
              type="text"
              id={`fp-${tableId}-${rowIndex}-${columnIndex}`}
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
          className="datetime"
          sideLayout={!inRow && fieldStyles.sideLayout}
          inRow={inRow}
        >
          {
            ctrl.props.mode === 'single' && (
              <>
                <LabelWrapper
                  htmlFor={`fp-${ctrl.internal_id}`}
                  formColor={fieldStyles.formColor}
                  labelTransform={fieldStyles.labelTransform}
                  formFontSize={fieldStyles.formFontSize}
                  sideLayout={!inRow && fieldStyles.sideLayout}
                >
                  {ctrl.props.label || 'Date & Time'}
                  {
                    ctrl.props.required && (
                      <RequiredText formColor={fieldStyles.formColor}>
                        (required)
                      </RequiredText>
                    )
                  }
                </LabelWrapper>
                <DateTypeWrapper
                  flexGrow={!inRow && fieldStyles.sideLayout}
                >
                  {
                    ctrl.props.time_section && (
                      <DateLabelWrapper>
                        <DateLabel
                          formColor={fieldStyles.formColor}
                          formFontSize={fieldStyles.formFontSize}
                        >
                          Time
                        </DateLabel>
                        <InputWrapper
                          type="text"
                          formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                          fieldBorder={fieldStyles.fieldBorder}
                          formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                          formFontSize={fieldStyles.formFontSize}
                          fieldPadding={fieldStyles.fieldPadding}
                          flexGrow={!inRow && fieldStyles.sideLayout}
                        />
                      </DateLabelWrapper>
                    )
                  }

                  {
                    ctrl.props.day_section && (
                      <DateLabelWrapper>
                        <DateLabel
                          formColor={fieldStyles.formColor}
                          formFontSize={fieldStyles.formFontSize}
                        >
                          Day
                        </DateLabel>
                        <InputWrapper
                          type="text"
                          formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                          fieldBorder={fieldStyles.fieldBorder}
                          formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                          formFontSize={fieldStyles.formFontSize}
                          fieldPadding={fieldStyles.fieldPadding}
                          flexGrow={!inRow && fieldStyles.sideLayout}
                        />
                      </DateLabelWrapper>
                    )
                  }

                  {
                    ctrl.props.month_section && (
                      <DateLabelWrapper>
                        <DateLabel
                          formColor={fieldStyles.formColor}
                          formFontSize={fieldStyles.formFontSize}
                        >
                          Month
                        </DateLabel>
                        <InputWrapper
                          type="text"
                          formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                          fieldBorder={fieldStyles.fieldBorder}
                          formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                          formFontSize={fieldStyles.formFontSize}
                          fieldPadding={fieldStyles.fieldPadding}
                          flexGrow={!inRow && fieldStyles.sideLayout}
                        />
                      </DateLabelWrapper>
                    )
                  }

                  {
                    ctrl.props.year_section && (
                      <DateLabelWrapper>
                        <DateLabel
                          formColor={fieldStyles.formColor}
                          formFontSize={fieldStyles.formFontSize}
                        >
                          Year
                        </DateLabel>
                        <InputWrapper
                          type="text"
                          formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                          fieldBorder={fieldStyles.fieldBorder}
                          formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                          formFontSize={fieldStyles.formFontSize}
                          fieldPadding={fieldStyles.fieldPadding}
                          flexGrow={!inRow && fieldStyles.sideLayout}
                        />
                      </DateLabelWrapper>
                    )
                  }
                </DateTypeWrapper>
              </>
            )
          }
          {
            ctrl.props.mode === 'range' && (
              <>
                <LabelWrapper
                  htmlFor={`fp-${ctrl.internal_id}`}
                  formColor={fieldStyles.formColor}
                  labelTransform={fieldStyles.labelTransform}
                  formFontSize={fieldStyles.formFontSize}
                >
                  {ctrl.props.label || 'Date & Time'}
                </LabelWrapper>
                <DateRangeWrapper>
                  <DateRangeLabel
                    htmlFor={`fp-${ctrl.internal_id}-1`}
                    className="date-range"
                  >
                    {
                      ctrl.props.time_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Time
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }

                    {
                      ctrl.props.day_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Day
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }

                    {
                      ctrl.props.month_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Month
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }

                    {
                      ctrl.props.year_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Year
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }
                  </DateRangeLabel>
                  <DateRangeLabel
                    formColor={fieldStyles.formColor}
                  >
                    to
                  </DateRangeLabel>
                  <DateRangeLabel
                    htmlFor={`fp-${ctrl.internal_id}-2`}
                    className="date-range"
                  >
                    {
                      ctrl.props.time_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Time
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }

                    {
                      ctrl.props.day_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Day
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }

                    {
                      ctrl.props.month_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Month
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }

                    {
                      ctrl.props.year_section && (
                        <DateLabelWrapper>
                          <DateLabel
                            formColor={fieldStyles.formColor}
                            formFontSize={fieldStyles.formFontSize}
                          >
                            Year
                          </DateLabel>
                          <DateRangeField
                            type="text"
                            formFieldBorderColor={fieldStyles.formFieldBorderColor}
                            formFieldBackgroundColor={fieldStyles.formFieldBackgroundColor}
                            fieldBorder={fieldStyles.fieldBorder}
                            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
                            formFontSize={fieldStyles.formFontSize}
                            fieldPadding={fieldStyles.fieldPadding}
                          />
                        </DateLabelWrapper>
                      )
                    }
                  </DateRangeLabel>
                </DateRangeWrapper>
              </>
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
              style={[
                pdfFieldStyles.field,
                pdfFieldStyles.miniField,
              ]}
            />
          </View>
        );
      }

      return (
        <View
          style={[
            (inRow || (ctrl.props.mode === 'range')) ? pdfFieldStyles.viewWrapperNoSide : pdfFieldStyles.viewWrapper,
          ]}
          wrap={false}
        >
          <Text
            style={(inRow || (ctrl.props.mode === 'range')) ? pdfFieldStyles.labelNoSide : pdfFieldStyles.label}
          >
            {ctrl.props.label || 'Date & Time'}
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
            (ctrl.props.mode === 'single') && (
              <View
                style={!inRow && pdfFieldStyles.sideContainers}
              >
                <View
                  style={pdfFieldConstants.dateFieldWrapper}
                >
                  {
                    ctrl.props.time_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Time
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                            { width: '100%' },
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.day_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Day
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                            { width: '100%' },
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.month_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Month
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                            { width: '100%' },
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.year_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Year
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                            { width: '100%' },
                          ]}
                        />
                      </View>
                    )
                  }
                </View>
              </View>
            )
          }
          {
            ctrl.props.mode === 'range' && (
              <View
                style={pdfFieldConstants.dateRangeWrapper}
              >
                <View
                  style={pdfFieldConstants.dateRangeSubWrapper}
                >
                  {
                    ctrl.props.time_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Time
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.day_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Day
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.month_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Month
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.year_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Year
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                </View>
                <View
                  style={pdfFieldConstants.dateRangeSubWrapper}
                >
                  <Text
                    style={[
                      pdfFieldConstants.dateRangeLabel,
                      pdfFieldStyles.miniLabel,
                      { marginRight: '8px' },
                    ]}
                  >
                    to
                  </Text>
                </View>
                <View
                  style={pdfFieldConstants.dateRangeSubWrapper}
                >
                  {
                    ctrl.props.time_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Time
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.day_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Day
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.month_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Month
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                  {
                    ctrl.props.year_section && (
                      <View
                        style={pdfFieldConstants.dateRangeItem}
                      >
                        <Text
                          style={[
                            pdfFieldConstants.dateRangeLabel,
                            pdfFieldStyles.miniLabel,
                          ]}
                        >
                          Year
                        </Text>
                        <Text
                          style={[
                            pdfFieldStyles.field,
                            pdfFieldStyles.miniField,
                            pdfFieldConstants.dateRangeField,
                          ]}
                        />
                      </View>
                    )
                  }
                </View>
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

const datetimeFieldDefaultProps = {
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

DatetimeField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType),
  type: PropTypes.string.isRequired,
  inTable: PropTypes.bool,
  tableCtrl: PropTypes.shape({
    label: PropTypes.string,
    title: PropTypes.string,
    subtext: PropTypes.string,
    mode: PropTypes.string,
    date_format: PropTypes.string,
    min_date: PropTypes.string,
    max_date: PropTypes.string,
    min_time: PropTypes.string,
    max_time: PropTypes.string,
    required: PropTypes.bool,
    past: PropTypes.bool,
    future: PropTypes.bool,
    now: PropTypes.bool,
    disabled_days: PropTypes.array,
  }),
  columnIndex: PropTypes.number,
  rowIndex: PropTypes.number,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
  tableId: PropTypes.string,
};

export default DatetimeField;
