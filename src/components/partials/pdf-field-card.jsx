/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import ShortTextPDF from '../fields/short-text-field';
import LongTextPDF from '../fields/long-text-field';
import LabeledInputPDF from '../fields/labeled-input-field';
import NumberPDF from '../fields/number-field';
import PhonePDF from '../fields/phone-field';
import DatetimePDF from '../fields/datetime-field';
import EmailPDF from '../fields/email-field';
import TablePDF from '../fields/table-field';
import SignaturePDF from '../fields/signature-field';
import RadioPDF from '../fields/radio-field';
import CheckboxPDF from '../fields/checkbox-field';
import ImageChoicePDF from '../fields/image-choice-field';
import SmileyRatingPDF from '../fields/smiley-rating-field';
import ScaleRatingPDF from '../fields/scale-rating-field';
import MatrixRatingPDF from '../fields/matrix-rating-field';
import SectionHeaderPDF from '../fields/section-header-field';
import DescriptionPDF from '../fields/description-field';
import MediaImagePDF from '../fields/media-image-field';
import AddRowPDF from '../fields/add-row-field';
import {
  pdfFieldStylesPropTypes, pdfFieldConstantsPropTypes,
} from './prop-types/pdf-style-proptypes';
import ControlPropType from './prop-types/control-proptype';

const PDFFieldCard = ({
  ctrl, pdfFieldStyles, pdfFieldConstants,
}) => {
  const PDFFields = {
    text_input: ShortTextPDF,
    text_area: LongTextPDF,
    labeled_input: LabeledInputPDF,
    email: EmailPDF,
    number_input: NumberPDF,
    datetime: DatetimePDF,
    phone: PhonePDF,
    table_field: TablePDF,
    signature: SignaturePDF,
    radio_buttons: RadioPDF,
    checkboxes: CheckboxPDF,
    image_choice: ImageChoicePDF,
    scale_rating: ScaleRatingPDF,
    smiley_rating: SmileyRatingPDF,
    matrix_rating: MatrixRatingPDF,
    media_header: SectionHeaderPDF,
    media_image: MediaImagePDF,
    description: DescriptionPDF,
    add_row: AddRowPDF,
  };
  const PDFField = PDFFields[ctrl.type];

  return (
    <PDFField
      ctrl={ctrl}
      type="pdf"
      pdfFieldStyles={pdfFieldStyles}
      pdfFieldConstants={pdfFieldConstants}
    />
  );
};

PDFFieldCard.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes).isRequired,
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes).isRequired,
};

export default PDFFieldCard;
