/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import {
  PageFieldWrapper, SectionHeader,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const SectionHeaderField = ({
  ctrl,
  type,
  pdfFieldStyles = sectionHeaderFieldDefaultProps.pdfFieldStyles,
  fieldStyles = sectionHeaderFieldDefaultProps.fieldStyles,
}) => {
  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      return (
        <PageFieldWrapper
          className="section-header"
        >
          <SectionHeader
            divider={ctrl.props.divider}
            formColor={fieldStyles.formColor}
            formFontSize={fieldStyles.formFontSize}
            alignment={ctrl.props.alignment}
            inPDF={inPDF}
          >
            <h2>{ctrl.props.text}</h2>
          </SectionHeader>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      return (
        <View
          style={[
            pdfFieldStyles.viewWrapper,
            { marginBottom: 0 },
          ]}
          wrap={false}
        >
          <View
            style={[
              pdfFieldStyles.headerWrapper,
              ctrl.props.divider && pdfFieldStyles.headerWrapperDivider,
              { textAlign: ctrl.props.alignment },
            ]}
          >
            <Text>{ctrl.props.text}</Text>
          </View>
        </View>
      );
    }

    default: return null;
  }
};

const sectionHeaderFieldDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  fieldStyles: fieldStylesDefaults,
};

SectionHeaderField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  type: PropTypes.string.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default SectionHeaderField;
