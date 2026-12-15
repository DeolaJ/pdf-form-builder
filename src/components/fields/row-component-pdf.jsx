import React from 'react';
import PropTypes from 'prop-types';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const RowComponentPDF = ({
  ctrl,
  RowControlComponent,
  pdfFieldStyles = rowComponentPDFDefaultProps.pdfFieldStyles,
  pdfFieldConstants = rowComponentPDFDefaultProps.pdfFieldConstants,
}) => (
  <RowControlComponent
    ctrl={ctrl}
    type="pdf"
    pdfFieldStyles={pdfFieldStyles}
    pdfFieldConstants={pdfFieldConstants}
    inRow
  />
);

const rowComponentPDFDefaultProps = {
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
};

RowComponentPDF.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  RowControlComponent: PropTypes.func.isRequired,
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
};

export default RowComponentPDF;
