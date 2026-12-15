/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';

const TableComponent = ({
  type, tableCtrl, TableControlComponent, columnIndex,
  pdfFieldStyles = tableComponentDefaultProps.pdfFieldStyles,
  pdfFieldConstants = tableComponentDefaultProps.pdfFieldConstants,
  fieldStyles = tableComponentDefaultProps.fieldStyles,
  rowIndex,
  tableId = tableComponentDefaultProps.tableId,
}) => {
  switch (type) {
    case 'page': {
      const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
      return (
        <TableControlComponent
          tableCtrl={tableCtrl}
          type="page"
          rowIndex={rowIndex}
          inTable
          columnIndex={columnIndex}
          tableId={tableId}
          fieldStyles={!inPDF ? {
            formFontSize: 10,
            fieldPadding: '10px 20px',
          } : {
            ...fieldStyles,
            formFontSize: +fieldStyles.formFontSize - 2,
            fieldPadding: '10px 20px',
          }}
        />
      );
    }

    case 'pdf': {
      return (
        <TableControlComponent
          tableCtrl={tableCtrl}
          type="pdf"
          inTable
          columnIndex={columnIndex}
          pdfFieldConstants={pdfFieldConstants}
          pdfFieldStyles={pdfFieldStyles}
        />
      );
    }

    default: return null;
  }
};

const tableComponentDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
  tableId: '',
};

TableComponent.propTypes = {
  type: PropTypes.string.isRequired,
  tableCtrl: PropTypes.shape({
    label: PropTypes.string,
    title: PropTypes.string,
    placeholder: PropTypes.string,
    subtext: PropTypes.string,
    appended_text: PropTypes.string,
    prepended_text: PropTypes.string,
    operation: PropTypes.string,
    min_time: PropTypes.string,
    max_time: PropTypes.string,
    min_date: PropTypes.string,
    max_date: PropTypes.string,
    time_format: PropTypes.string,
    mode: PropTypes.string,
    date_format: PropTypes.string,
    phone_default_code: PropTypes.string,
    rating_type: PropTypes.string,
    image_size: PropTypes.string,
    image_url: PropTypes.string,
    text: PropTypes.string,
    min_rows: PropTypes.number,
    max_rows: PropTypes.number,
    columns: PropTypes.number,
    scale_count: PropTypes.number,
    required: PropTypes.bool,
    left: PropTypes.bool,
    right: PropTypes.bool,
    past: PropTypes.bool,
    future: PropTypes.bool,
    now: PropTypes.bool,
    stacked: PropTypes.bool,
    phone_codes_limit: PropTypes.bool,
    unstackable: PropTypes.bool,
    no_table_border: PropTypes.bool,
    shuffle_options: PropTypes.bool,
    divider: PropTypes.bool,
    inline: PropTypes.bool,
    show_labels: PropTypes.bool,
    phone_valid_codes: PropTypes.array,
    disabled_days: PropTypes.array,
    column_headers: PropTypes.array,
    column_types: PropTypes.array,
    column_widths: PropTypes.array,
    weights: PropTypes.array,
    images: PropTypes.array,
    options: PropTypes.array,
    option_labels: PropTypes.array,
    row_headers: PropTypes.array,
    controls: PropTypes.array,
    other: PropTypes.object,
  }).isRequired,
  TableControlComponent: PropTypes.func.isRequired,
  columnIndex: PropTypes.number.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  rowIndex: PropTypes.number.isRequired,
  tableId: PropTypes.string,
};

export default TableComponent;
