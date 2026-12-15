/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  DescriptionWrapper, PageFieldWrapper,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const DescriptionField = ({
  ctrl,
  type,
  pdfFieldStyles = descriptionFieldDefaultProps.pdfFieldStyles,
  fieldStyles = descriptionFieldDefaultProps.fieldStyles,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="description"
        >
          <DescriptionWrapper
            formColor={fieldStyles.formColor}
            formFontSize={fieldStyles.formFontSize}
            alignment={ctrl.props.alignment}
            inPDF={inPDF}
          >
            {ctrl.props.text}
          </DescriptionWrapper>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View style={pdfFieldStyles.viewWrapperNoSide}>
          <Text
            style={[
              pdfFieldStyles.descriptionText,
              { textAlign: ctrl.props.alignment },
            ]}
          >
            {ctrl.props.text}
          </Text>
        </View>
      );
    }

    default: return null;
  }
};

const descriptionFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  fieldStyles: fieldStylesDefaults,
};

DescriptionField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default DescriptionField;
