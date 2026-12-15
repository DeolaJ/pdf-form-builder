/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  PageFieldWrapper, LabelWrapper, ScaleLabel, ScaleOptionInput,
  ScaleWrapper, ScaleImage, RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const ScaleRatingField = ({
  ctrl = scaleRatingFieldDefaultProps.ctrl,
  type,
  inTable = scaleRatingFieldDefaultProps.inTable,
  tableCtrl = scaleRatingFieldDefaultProps.tableCtrl,
  columnIndex = scaleRatingFieldDefaultProps.columnIndex,
  rowIndex = scaleRatingFieldDefaultProps.rowIndex,
  pdfFieldConstants = scaleRatingFieldDefaultProps.pdfFieldConstants,
  pdfFieldStyles = scaleRatingFieldDefaultProps.pdfFieldStyles,
  fieldStyles = scaleRatingFieldDefaultProps.fieldStyles,
  inRow = scaleRatingFieldDefaultProps.inRow,
  tableId = scaleRatingFieldDefaultProps.tableId,
}) => {
  const createScaleArray = (scaleCount) => {
    const newScaleArray = [];
    if (scaleCount === 0) {
      return newScaleArray;
    }
    for (let i = 0; i < scaleCount; i += 1) {
      newScaleArray.push(i);
    }
    return newScaleArray;
  };

  switch (type) {
    case 'page': {
      if (inTable) {
        return (
          <PageFieldWrapper
            className="scale-rating inTable"
          >
            <ScaleWrapper
              inline={tableCtrl.inline}
            >
              <ScaleLabel
                htmlFor={`fp-${tableId}-${rowIndex}-${columnIndex}-1`}
                formColor={fieldStyles.formColor}
              >
                {tableCtrl.options[0]}
              </ScaleLabel>
              <ScaleImage
                radioWidth={fieldStyles.radioWidth}
                inline={tableCtrl.inline}
              >
                {
                  createScaleArray(tableCtrl.scale_count).map((scale, index) => (
                    <React.Fragment key={scale}>
                      <ScaleOptionInput
                        type="radio"
                        id={`fp-${tableId}-${rowIndex}-${columnIndex}-${index}`}
                        formFieldBorderColor={fieldStyles.formFieldBorderColor}
                        inline={tableCtrl.inline}
                      />
                    </React.Fragment>
                  ))
                }
              </ScaleImage>
              <ScaleLabel
                htmlFor={`fp-${tableId}-${rowIndex}-${columnIndex}-2`}
                formColor={fieldStyles.formColor}
              >
                {tableCtrl.options[1]}
              </ScaleLabel>
            </ScaleWrapper>
          </PageFieldWrapper>
        );
      }

      return (
        <PageFieldWrapper
          className="scale-rating"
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
            {ctrl.props.label || 'Scale Rating'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <ScaleWrapper
            inline={ctrl.props.inline}
            flexGrow={!inRow && fieldStyles.sideLayout}
          >
            <ScaleLabel
              htmlFor={`fp-${ctrl.internal_id}-1`}
              formColor={fieldStyles.formColor}
            >
              {ctrl.props.options[0]}
            </ScaleLabel>
            <ScaleImage
              inline={ctrl.props.inline}
            >
              {
                createScaleArray(ctrl.props.scale_count).map((scale, index) => (
                  <React.Fragment key={scale}>
                    <ScaleOptionInput
                      type="radio"
                      id={`fp-${ctrl.internal_id}${index}`}
                      formFieldBorderColor={fieldStyles.formFieldBorderColor}
                      inline={ctrl.props.inline}
                    />
                  </React.Fragment>
                ))
              }
            </ScaleImage>
            <ScaleLabel
              htmlFor={`fp-${ctrl.internal_id}-2`}
              formColor={fieldStyles.formColor}
            >
              {ctrl.props.options[1]}
            </ScaleLabel>
          </ScaleWrapper>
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
          >
            <View
              style={[
                pdfFieldConstants.scaleWrapper,
                !tableCtrl.inline && {
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                },
              ]}
            >
              <Text
                style={pdfFieldStyles.miniLabel}
              >
                {tableCtrl.options[0]}
              </Text>
              <View
                style={[
                  pdfFieldConstants.scaleImageWrapper,
                  !tableCtrl.inline && {
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: '0',
                  },
                ]}
              >
                {
                  createScaleArray(tableCtrl.scale_count).map((scale) => (
                    <React.Fragment key={scale}>
                      <Text
                        style={[
                          pdfFieldConstants.scaleImage, pdfFieldConstants.miniSelectImage,
                          !tableCtrl.inline && { margin: '0', paddingHorizontal: '0' },
                          pdfFieldStyles.radio,
                        ]}
                      />
                    </React.Fragment>
                  ))
                }
              </View>
              <Text
                style={pdfFieldStyles.miniLabel}
              >
                {tableCtrl.options[1]}
              </Text>
            </View>
          </View>
        );
      }

      return (
        <View
          style={[
            inRow ? pdfFieldStyles.viewWrapperNoSide : pdfFieldStyles.viewWrapper,
          ]}
        >
          <Text
            style={inRow ? pdfFieldStyles.labelNoSide : pdfFieldStyles.label}
          >
            {ctrl.props.label || 'Scale Rating'}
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
              pdfFieldConstants.scaleWrapper,
              !inRow && pdfFieldStyles.sideContainers,
              !ctrl.props.inline && {
                flexDirection: 'column',
                alignItems: 'flex-start',
              },
            ]}
          >
            <Text
              style={pdfFieldStyles.miniLabel}
            >
              {ctrl.props.options[0]}
            </Text>
            <View
              style={[
                pdfFieldConstants.scaleImageWrapper,
                !ctrl.props.inline && {
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  padding: '0',
                  marginVertical: '5px',
                },
              ]}
            >
              {
                createScaleArray(ctrl.props.scale_count).map((scale) => (
                  <Text
                    key={scale}
                    style={[
                      pdfFieldConstants.scaleImage,
                      !ctrl.props.inline && {
                        margin: '2px 0',
                        paddingHorizontal: '0',
                        paddingVertical: '0',
                        marginHorizontal: '0',
                        width: '18px',
                      },
                      pdfFieldStyles.radio,
                    ]}
                  />
                ))
              }
            </View>
            <Text
              style={pdfFieldStyles.miniLabel}
            >
              {ctrl.props.options[1]}
            </Text>
          </View>
        </View>
      );
    }

    default: return null;
  }
};

const scaleRatingFieldDefaultProps = {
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

ScaleRatingField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType),
  type: PropTypes.string.isRequired,
  inTable: PropTypes.bool,
  tableCtrl: PropTypes.shape({
    label: PropTypes.string,
    title: PropTypes.string,
    scale_count: PropTypes.number,
    required: PropTypes.bool,
    inline: PropTypes.bool,
    weights: PropTypes.array,
    options: PropTypes.array,
  }),
  columnIndex: PropTypes.number,
  rowIndex: PropTypes.number,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
  tableId: PropTypes.string,
};

export default ScaleRatingField;
