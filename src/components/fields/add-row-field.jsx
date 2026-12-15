/* eslint-disable max-lines */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { View } from '@react-pdf/renderer';
import { Droppable } from '@hello-pangea/dnd';
import styled from '@emotion/styled';
import ShortTextField from './short-text-field';
import LongTextField from './long-text-field';
import LabeledInputField from './labeled-input-field';
import NumberField from './number-field';
import PhoneField from './phone-field';
import DatetimeField from './datetime-field';
import EmailField from './email-field';
import SignatureField from './signature-field';
import RadioField from './radio-field';
import CheckboxField from './checkbox-field';
import SmileyRatingField from './smiley-rating-field';
import ScaleRatingField from './scale-rating-field';
import DescriptionField from './description-field';
import MediaImageField from './media-image-field';
import RowComponent from './connect-fields/connect-row-component';
import RowComponentPDF from './row-component-pdf';
// import DummyRowComponent from './dummy-row-component';
import { RowFieldWrapper, PageFieldWrapper } from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const RowLabel = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  z-index: 2;
  padding: .5rem;
  color: white;
  opacity: .5;
  font-size: 11px;
  background: tomato;
`;

const RowFieldPlaceholder = styled.p`
  position: absolute;
  left: 50%;
  top: 36%;
  transform: translate(-50%, -50%);
  font-size: .875rem;
`;

const AddRowField = ({
  type,
  ctrl,
  pdfFieldStyles = addRowFieldDefaultProps.pdfFieldStyles,
  pdfFieldConstants = addRowFieldDefaultProps.pdfFieldConstants,
  fieldStyles = addRowFieldDefaultProps.fieldStyles,
}) => {
  const RowFields = {
    text_input: ShortTextField,
    text_area: LongTextField,
    labeled_input: LabeledInputField,
    email: EmailField,
    number_input: NumberField,
    datetime: DatetimeField,
    phone: PhoneField,
    signature: SignatureField,
    radio_buttons: RadioField,
    checkboxes: CheckboxField,
    scale_rating: ScaleRatingField,
    smiley_rating: SmileyRatingField,
    media_image: MediaImageField,
    description: DescriptionField,
  };

  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="add-row"
        >
          {
            !inPDF && (ctrl.props.controls.length < 3) && (
              <RowLabel>
                drop here
              </RowLabel>
            )
          }
          {
            inPDF ? (
              <RowFieldWrapper
                inPDF={inPDF}
              >
                {
                  ctrl.props.controls.length > 0 && ctrl.props.controls.map((rowCtrl, index) => {
                    const RowField = RowFields[rowCtrl.type];

                    return (
                      <RowComponent
                        key={rowCtrl.internal_id}
                        id={rowCtrl.internal_id}
                        index={index}
                        ctrl={rowCtrl}
                        rowInternalId={ctrl.internal_id}
                        RowControlComponent={RowField}
                        fieldStyles={fieldStyles}
                        type="page-preview"
                      />
                    );
                  })
                }
              </RowFieldWrapper>
            ) : (
              <Droppable
                droppableId={`${ctrl.internal_id} add-row`}
                direction="horizontal"
              >
                {(provided, snapshot) => (
                  <RowFieldWrapper
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    isDraggingOver={snapshot.isDraggingOver}
                    inPDF={false}
                    style={!inPDF ? { minHeight: '100px', position: 'relative' } : null}
                  >
                    {
                      ctrl.props.controls.length === 0 && (
                        <RowFieldPlaceholder>
                          Add form fields to this row (3 max)
                        </RowFieldPlaceholder>
                      )
                    }
                    {
                      ctrl.props.controls.length > 0
                      && ctrl.props.controls.map((rowCtrl, index) => {
                        const RowField = RowFields[rowCtrl.type];

                        return (
                          <RowComponent
                            key={rowCtrl.internal_id}
                            id={rowCtrl.internal_id}
                            index={index}
                            ctrl={rowCtrl}
                            rowInternalId={ctrl.internal_id}
                            RowControlComponent={RowField}
                            fieldStyles={fieldStyles}
                            type="page"
                          />
                        );
                      })
                    }
                    {provided.placeholder}
                  </RowFieldWrapper>
                )}
              </Droppable>
            )
          }
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View style={[pdfFieldStyles.viewWrapper, pdfFieldConstants.rowWrapper]} wrap={false}>
          {
            ctrl.props.controls.length > 0 && ctrl.props.controls.map((rowCtrl, index) => {
              const RowField = RowFields[rowCtrl.type];

              return (
                <View
                  key={rowCtrl.internal_id}
                  style={[
                    pdfFieldConstants.rowFieldWrapper,
                    index === (ctrl.props.controls.length - 1) && { paddingRight: '0' },
                  ]}
                >
                  <RowComponentPDF
                    ctrl={rowCtrl}
                    RowControlComponent={RowField}
                    pdfFieldConstants={pdfFieldConstants}
                    pdfFieldStyles={pdfFieldStyles}
                  />
                </View>
              );
            })
          }
        </View>
      );
    }

    default: return null;
  }
};

const addRowFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
};

AddRowField.propTypes = {
  type: PropTypes.string.isRequired,
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default AddRowField;
