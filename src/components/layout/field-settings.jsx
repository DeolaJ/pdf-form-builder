/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import ShortTextOptions from '../field-options/short-text-options';
import LongTextOptions from '../field-options/long-text-options';
import LabeledInputOptions from '../field-options/labeled-input-options';
import NumberOptions from '../field-options/number-options';
import PhoneOptions from '../field-options/phone-options';
import DatetimeOptions from '../field-options/datetime-options';
import EmailOptions from '../field-options/email-options';
import TableOptions from '../field-options/table-options';
import SignatureOptions from '../field-options/signature-options';
import RadioOptions from '../field-options/radio-options';
import CheckboxOptions from '../field-options/checkbox-options';
import ImageChoiceOptions from '../field-options/image-choice-options';
import SmileyRatingOptions from '../field-options/smiley-rating-options';
import ScaleRatingOptions from '../field-options/scale-rating-options';
import MatrixRatingOptions from '../field-options/matrix-rating-options';
import SectionHeaderOptions from '../field-options/section-header-options';
import DescriptionOptions from '../field-options/description-options';
import MediaImageOptions from '../field-options/media-image-options';
import AddRowOptions from '../field-options/add-row-options';
import ControlPropType from '../partials/prop-types/control-proptype';

const FieldSettingsWrapper = styled.div`
  padding: 1.5rem 1.5rem 1rem;
`;

const FieldSettings = ({
  ctrl, setControlOption,
}) => {
  const FieldOptions = {
    text_input: ShortTextOptions,
    text_area: LongTextOptions,
    labeled_input: LabeledInputOptions,
    email: EmailOptions,
    number_input: NumberOptions,
    datetime: DatetimeOptions,
    phone: PhoneOptions,
    table_field: TableOptions,
    signature: SignatureOptions,
    radio_buttons: RadioOptions,
    checkboxes: CheckboxOptions,
    image_choice: ImageChoiceOptions,
    scale_rating: ScaleRatingOptions,
    smiley_rating: SmileyRatingOptions,
    matrix_rating: MatrixRatingOptions,
    media_header: SectionHeaderOptions,
    media_image: MediaImageOptions,
    description: DescriptionOptions,
    add_row: AddRowOptions,
  };
  const FieldOption = FieldOptions[ctrl.type];

  if (ctrl.type) {
    return (
      <FieldSettingsWrapper>
        <FieldOption
          ctrl={ctrl}
          setControlOption={setControlOption}
        />
      </FieldSettingsWrapper>
    );
  }
  return null;
};

FieldSettings.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  setControlOption: PropTypes.func.isRequired,
};

export default FieldSettings;
