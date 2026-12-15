/* eslint-disable no-nested-ternary */
/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { Text, View } from '@react-pdf/renderer';
import { FiStar } from 'react-icons/fi';
import { PdfStar } from '../partials/pdf-icons';
import {
  LabelWrapper, PageFieldWrapper, MatrixTableWrapper,
  MatrixTableHeadRowWrapper, MatrixTableBodyRowWrapper, RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const MatrixHeadRow = styled.th`
  width: ${(props) => (
    props.width ? props.width : null
  )}
`;

const MatrixBodyRow = styled.td`
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize}px` : '12px')};
  width: ${(props) => (
    props.width ? props.width : null
  )}
`;

const MatrixRatingField = ({
  ctrl,
  type,
  pdfFieldStyles = matrixRatingFieldDefaultProps.pdfFieldStyles,
  pdfFieldConstants = matrixRatingFieldDefaultProps.pdfFieldConstants,
  fieldStyles = matrixRatingFieldDefaultProps.fieldStyles,
}) => {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const createColumns = () => {
    const newColumns = [];
    for (let i = 0; i < ctrl.props.columns; i += 1) {
      newColumns.push(i);
    }
    setColumns(newColumns);
  };
  const createRows = () => {
    const newRows = [];
    for (let i = 0; i < ctrl.props.row_headers.length; i += 1) {
      newRows.push(i);
    }
    setRows(newRows);
  };

  useEffect(() => {
    if (ctrl.props.columns > 0) {
      createColumns();
    }
    if (ctrl.props.row_headers.length > 0) {
      createRows();
    }
  }, []);

  useEffect(() => {
    if (ctrl.props.columns > 0) {
      createColumns();
    }
  }, [ctrl.props.columns]);

  useEffect(() => {
    if (ctrl.props.row_headers.length > 0) {
      createRows();
    }
  }, [ctrl.props.row_headers]);

  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="matrix-rating"
        >
          <LabelWrapper
            htmlFor={`fp-${ctrl.internal_id}`}
            formColor={fieldStyles.formColor}
            labelTransform={fieldStyles.labelTransform}
            formFontSize={fieldStyles.formFontSize}
          >
            {ctrl.props.label || 'Likert Table'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <MatrixTableWrapper
            noBorder={ctrl.props.no_table_border}
            id={`fp-${ctrl.internal_id}`}
            fieldBorder={fieldStyles.fieldBorder}
            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
          >
            <thead>
              <MatrixTableHeadRowWrapper
                formFontSize={fieldStyles.formFontSize}
                className="first-row last-row"
              >
                <MatrixHeadRow className="first-item" />
                {
                  columns.length > 0 && columns.map((column) => (
                    <React.Fragment key={column}>
                      <MatrixHeadRow>
                        {ctrl.props.column_headers[column]}
                      </MatrixHeadRow>
                    </React.Fragment>
                  ))
                }
              </MatrixTableHeadRowWrapper>
            </thead>
            <tbody>
              {
                rows.length > 0 && rows.map((row) => (
                  <React.Fragment key={row}>
                    <MatrixTableBodyRowWrapper className={(row === 0) ? 'first-row' : ((row === rows.length - 1) ? 'last-row' : null)}>
                      <MatrixBodyRow
                        className="first-item"
                        formFontSize={fieldStyles.formFontSize}
                      >
                        {ctrl.props.row_headers[row]}
                      </MatrixBodyRow>
                      {
                        columns.length > 0 && columns.map((column) => (
                          <React.Fragment key={column}>
                            <MatrixBodyRow className={(column === columns.length - 1) ? 'last-item' : null}>
                              <div>
                                {
                                  ctrl.props.rating_type === 'radio' && (
                                    <input
                                      id={`fp-${ctrl.internal_id}-${row}-${column}`}
                                      type="radio"
                                    />
                                  )
                                }
                                {
                                  ctrl.props.rating_type === 'star' && (
                                    <FiStar
                                      id={`fp-${ctrl.internal_id}-${row}-${column}`}
                                      size={18}
                                      aria-label="Star option"
                                    />
                                  )
                                }
                              </div>
                            </MatrixBodyRow>
                          </React.Fragment>
                        ))
                      }
                    </MatrixTableBodyRowWrapper>
                  </React.Fragment>
                ))
              }
            </tbody>
          </MatrixTableWrapper>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View style={pdfFieldStyles.viewWrapperNoSide}>
          <Text
            style={pdfFieldStyles.labelNoSide}
          >
            {ctrl.props.label || 'Likert Table'}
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
              pdfFieldStyles.tableWrapper,
              ctrl.props.no_table_border && {
                border: 'none',
              },
            ]}
          >
            <View
              style={pdfFieldConstants.tableHead}
            >
              <View
                style={[
                  pdfFieldStyles.tableHeadRow,
                  ctrl.props.no_table_border && {
                    borderBottom: 'none',
                  },
                ]}
                wrap={false}
              >
                <View
                  style={[
                    pdfFieldStyles.tableHeadCol,
                    columns.length > 0 && { width: `${100 / (columns.length)}%` },
                    ctrl.props.no_table_border && { paddingLeft: '0' },
                  ]}
                  wrap={false}
                >
                  <Text />
                </View>
                {
                  columns.length > 0 && columns.map((column) => (
                    <React.Fragment key={column}>
                      <View
                        style={[
                          pdfFieldStyles.tableHeadCol,
                          {
                            width: `${100 / (columns.length)}%`,
                            alignItems: 'center',
                            justifyContent: 'center',
                            display: 'flex',
                          },
                        ]}
                        wrap={false}
                      >
                        <Text>
                          {ctrl.props.column_headers[column]}
                        </Text>
                      </View>
                    </React.Fragment>
                  ))
                }
              </View>
            </View>
            <View
              style={pdfFieldConstants.tableBody}
            >
              {
                rows.length > 0 && rows.map((row) => (
                  <React.Fragment key={row}>
                    <View
                      style={[
                        pdfFieldStyles.tableBodyRow,
                        ctrl.props.no_table_border && { border: 'none', borderBottom: 'none' },
                        row === (rows.length - 1) && { borderBottom: '0' },
                      ]}
                      wrap={false}
                    >
                      <View
                        style={[
                          pdfFieldStyles.tableBodyCol,
                          columns.length > 0 && { width: `${100 / (columns.length)}%`, paddingVertical: '10px' },
                          ctrl.props.no_table_border && { paddingLeft: '0' },
                        ]}
                        wrap={false}
                      >
                        <Text>
                          {ctrl.props.row_headers[row]}
                        </Text>
                      </View>
                      {
                        columns.length > 0 && columns.map((column) => (
                          <React.Fragment key={column}>
                            <View
                              style={[
                                pdfFieldStyles.tableBodyCol,
                                {
                                  width: `${100 / (columns.length)}%`,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  display: 'flex',
                                },
                              ]}
                            >
                              {
                                ctrl.props.rating_type === 'radio' && (
                                  <Text style={pdfFieldStyles.radio} />
                                )
                              }
                              {
                                ctrl.props.rating_type === 'star' && (
                                  <PdfStar size={14} style={pdfFieldConstants.matrixStar} />
                                )
                              }
                            </View>
                          </React.Fragment>
                        ))
                      }
                    </View>
                  </React.Fragment>
                ))
              }
            </View>
          </View>
        </View>
      );
    }

    default: return null;
  }
};

const matrixRatingFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
};

MatrixRatingField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default MatrixRatingField;
