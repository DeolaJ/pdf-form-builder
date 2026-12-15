/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import loadable from '../../lib/loadable';
import {
  fieldStylesDefaults, fieldStylesPropTypes,
} from './prop-types/pdf-style-proptypes';
import ControlPropType from './prop-types/control-proptype';
import FieldCardLoader from './field-card-loader';
import ErrorBoundary from '../layout/connect-layouts/connect-error-boundary';

const LazyShortTextField = loadable(
  () => import(
    /* webpackChunkName: "Short Text Field" */
    '../fields/short-text-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyLongTextField = loadable(
  () => import(
    /* webpackChunkName: "Long Text Field" */
    '../fields/long-text-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyLabeledInputField = loadable(
  () => import(
    /* webpackChunkName: "Labeled Input Field" */
    '../fields/labeled-input-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyNumberField = loadable(
  () => import(
    /* webpackChunkName: "Number Field" */
    '../fields/number-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyPhoneField = loadable(
  () => import(
    /* webpackChunkName: "Phone Field" */
    '../fields/phone-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyDatetimeField = loadable(
  () => import(
    /* webpackChunkName: "Datetime Field" */
    '../fields/datetime-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyEmailField = loadable(
  () => import(
    /* webpackChunkName: "Email Field" */
    '../fields/email-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyTableField = loadable(
  () => import(
    /* webpackChunkName: "Table Field" */
    '../fields/table-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazySignatureField = loadable(
  () => import(
    /* webpackChunkName: "Signature Field" */
    '../fields/signature-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyRadioField = loadable(
  () => import(
    /* webpackChunkName: "Radio Field" */
    '../fields/radio-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyCheckboxField = loadable(
  () => import(
    /* webpackChunkName: "Checkbox Field" */
    '../fields/checkbox-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyImageChoiceField = loadable(
  () => import(
    /* webpackChunkName: "Image Choice Field" */
    '../fields/image-choice-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazySmileyRatingField = loadable(
  () => import(
    /* webpackChunkName: "Smiley Rating Field" */
    '../fields/smiley-rating-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyScaleRatingField = loadable(
  () => import(
    /* webpackChunkName: "Scale Rating Field" */
    '../fields/scale-rating-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyMatrixRatingField = loadable(
  () => import(
    /* webpackChunkName: "Matrix Rating Field" */
    '../fields/matrix-rating-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazySectionHeaderField = loadable(
  () => import(
    /* webpackChunkName: "Section Header Field" */
    '../fields/section-header-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyDescriptionField = loadable(
  () => import(
    /* webpackChunkName: "Description Field" */
    '../fields/description-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyMediaImageField = loadable(
  () => import(
    /* webpackChunkName: "Media Image Field" */
    '../fields/media-image-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const LazyAddRowField = loadable(
  () => import(
    /* webpackChunkName: "Add Row Field" */
    '../fields/add-row-field'
  ),
  {
    fallback: <FieldCardLoader />,
  },
);

const PageFieldWrapper = styled.div`
`;

const PageFieldCard = ({
  ctrl, fieldStyles = pageFieldCardDefaultProps.fieldStyles,
}) => {
  const Fields = {
    text_input: LazyShortTextField,
    text_area: LazyLongTextField,
    labeled_input: LazyLabeledInputField,
    email: LazyEmailField,
    number_input: LazyNumberField,
    datetime: LazyDatetimeField,
    phone: LazyPhoneField,
    table_field: LazyTableField,
    signature: LazySignatureField,
    radio_buttons: LazyRadioField,
    checkboxes: LazyCheckboxField,
    image_choice: LazyImageChoiceField,
    scale_rating: LazyScaleRatingField,
    smiley_rating: LazySmileyRatingField,
    matrix_rating: LazyMatrixRatingField,
    media_header: LazySectionHeaderField,
    media_image: LazyMediaImageField,
    description: LazyDescriptionField,
    add_row: LazyAddRowField,
  };
  const Field = Fields[ctrl.type];

  return (
    <PageFieldWrapper>
      <ErrorBoundary>
        <Field
          ctrl={ctrl}
          type="page"
          fieldStyles={fieldStyles}
        />
      </ErrorBoundary>
    </PageFieldWrapper>
  );
};

const pageFieldCardDefaultProps = {
  fieldStyles: fieldStylesDefaults,
};

PageFieldCard.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default PageFieldCard;
