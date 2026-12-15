/* eslint-disable no-nested-ternary */
/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React, { useState, useLayoutEffect } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { Text, View } from '@react-pdf/renderer';
import ShortTextField from './short-text-field';
import NumberField from './number-field';
import DatetimeField from './datetime-field';
import EmailField from './email-field';
import RadioField from './radio-field';
import CheckboxField from './checkbox-field';
import SmileyRatingField from './smiley-rating-field';
import ScaleRatingField from './scale-rating-field';
import TableComponent from './table-component';
import {
  LabelWrapper, PageFieldWrapper, TableWrapper,
  TableHeadRowWrapper, TableBodyRowWrapper, SubtextWrapper,
  RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const TableHeadRow = styled.th`
  width: ${(props) => (
    props.width ? props.width : null
  )}
`;

const TableBodyRow = styled.td`
  width: ${(props) => (
    props.width ? props.width : null
  )}
`;

const TableField = ({
  ctrl,
  type,
  pdfFieldConstants = tableFieldDefaultProps.pdfFieldConstants,
  pdfFieldStyles = tableFieldDefaultProps.pdfFieldStyles,
  fieldStyles = tableFieldDefaultProps.fieldStyles,
}) => {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);

  const createColumns = () => {
    const newColumns = [];
    for (let i = 0; i < ctrl.props.columns; i += 1) {
      newColumns.push(i);
    }
    return newColumns;
  };
  const createRows = () => {
    const newRows = [];
    for (let i = 0; i < ctrl.props.rows; i += 1) {
      newRows.push(i);
    }
    return newRows;
  };

  useLayoutEffect(() => {
    if (ctrl.props.columns > 0) {
      const newColumns = createColumns();
      setColumns(newColumns);
    }
    if (ctrl.props.rows > 0) {
      const newRows = createRows();
      setRows(newRows);
    }
  }, []);

  useLayoutEffect(() => {
    if (ctrl.props.columns > 0) {
      const newColumns = createColumns();
      setColumns(newColumns);
    }
  }, [ctrl.props.columns]);

  useLayoutEffect(() => {
    if (ctrl.props.rows > 0) {
      const newRows = createRows();
      setRows(newRows);
    }
  }, [ctrl.props.rows]);

  const TableFields = {
    text_input: ShortTextField,
    email: EmailField,
    number_input: NumberField,
    datetime: DatetimeField,
    radio_buttons: RadioField,
    checkboxes: CheckboxField,
    scale_rating: ScaleRatingField,
    smiley_rating: SmileyRatingField,
  };

  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="table"
        >
          <LabelWrapper
            htmlFor={`fp-${ctrl.internal_id}`}
            formColor={fieldStyles.formColor}
            labelTransform={fieldStyles.labelTransform}
            formFontSize={fieldStyles.formFontSize}
          >
            {ctrl.props.label || 'Table'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <TableWrapper
            noBorder={ctrl.props.no_table_border}
            id={`fp-${ctrl.internal_id}`}
            fieldBorder={fieldStyles.fieldBorder}
            formFieldBorderRadius={fieldStyles.formFieldBorderRadius}
            formFieldBorderColor={fieldStyles.formFieldBorderColor}
          >
            <thead>
              <TableHeadRowWrapper
                formFontSize={fieldStyles.formFontSize}
                formColor={fieldStyles.formColor}
                className="first-row last-row"
              >
                {
                  createColumns().map((column, index) => (
                    <React.Fragment key={column}>
                      <TableHeadRow
                        width={ctrl.props.column_widths[column]}
                        className={(column === 0) ? 'first-item' : ((column === columns.length - 1) ? 'last-item' : null)}
                      >
                        {ctrl.props.column_headers[column]}
                        {
                          ctrl.table_props[index] && ctrl.table_props[index].required && (
                            <RequiredText formColor={fieldStyles.formColor}>
                              (required)
                            </RequiredText>
                          )
                        }
                      </TableHeadRow>
                    </React.Fragment>
                  ))
                }
              </TableHeadRowWrapper>
            </thead>
            <tbody>
              {
                createRows().map((row) => (
                  <React.Fragment key={row}>
                    <TableBodyRowWrapper className={(row === 0) ? 'first-row' : ((row === rows.length - 1) ? 'last-row' : null)}>
                      {
                        createColumns().map((column) => {
                          const TableComponentField = TableFields[ctrl.props.column_types[column]];

                          return (
                            <React.Fragment key={column}>
                              {
                                TableComponentField && (
                                  <TableBodyRow className={(column === 0) ? 'first-item' : ((column === columns.length - 1) ? 'last-item' : null)}>
                                    <TableComponent
                                      type="page"
                                      tableCtrl={ctrl.table_props[column]}
                                      TableControlComponent={TableComponentField}
                                      columnIndex={column}
                                      rowIndex={row}
                                      fieldStyles={fieldStyles}
                                      tableId={ctrl.internal_id}
                                    />
                                  </TableBodyRow>
                                )
                              }
                            </React.Fragment>
                          );
                        })
                      }
                    </TableBodyRowWrapper>
                  </React.Fragment>
                ))
              }
            </tbody>
          </TableWrapper>
          <SubtextWrapper>
            {ctrl.props.subtext}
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
            {ctrl.props.label || 'Table'}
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
                {
                  columns.length > 0 && columns.map((column, index) => (
                    <React.Fragment key={column}>
                      <View
                        style={[
                          pdfFieldStyles.tableHeadCol,
                          {
                            width: ctrl.props.column_widths[column] || `${100 / columns.length}%`,
                          },
                          ctrl.props.no_table_border && { paddingLeft: column === 0 ? '0' : null },
                        ]}
                      >
                        <Text>
                          {ctrl.props.column_headers[column]}
                          {
                            ctrl.table_props[index] && ctrl.table_props[index].required && (
                              <>
                                {'  '}
                                (required)
                              </>
                            )
                          }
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
                      {
                        columns.length > 0 && columns.map((column) => {
                          const TableComponentField = TableFields[ctrl.props.column_types[column]];

                          return (
                            <React.Fragment key={column}>
                              {
                                TableComponentField && (
                                  <View
                                    style={[
                                      pdfFieldStyles.tableBodyCol,
                                      {
                                        width: ctrl.props.column_widths[column] || `${100 / columns.length}%`,
                                      },
                                      ctrl.props.no_table_border && { paddingLeft: column === 0 ? '0' : null },
                                    ]}
                                    wrap={false}
                                  >
                                    <TableComponent
                                      type="pdf"
                                      tableCtrl={ctrl.table_props[column]}
                                      TableControlComponent={TableComponentField}
                                      columnIndex={column}
                                      rowIndex={row}
                                      pdfFieldStyles={pdfFieldStyles}
                                      pdfFieldConstants={pdfFieldConstants}
                                    />
                                  </View>
                                )
                              }
                            </React.Fragment>
                          );
                        })
                      }
                    </View>
                  </React.Fragment>
                ))
              }
            </View>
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

const tableFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
};

TableField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default TableField;
