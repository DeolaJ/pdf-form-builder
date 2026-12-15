/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { PDFDownloadLink } from '@react-pdf/renderer';
import isEmpty from 'lodash/isEmpty';
import { toast } from 'react-toastify';
import { FiDownload } from 'react-icons/fi';
import Button from '../partials/button';
import HorList from '../partials/horizontal-list';
import PDFRender from './pdf-render-download';
import pdfDesignPropTypes from '../partials/prop-types/design-proptypes';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const PDFActions = ({
  elements, pdfDesign, pdfName, setPreviewUrl, filename,
}) => (
  <HorList direction="right" spacing={60}>
    <ErrorBoundary content="An error occurred" color="white">
      <PDFDownloadLink
        document={<PDFRender pdfDesign={pdfDesign} elements={elements} pdfName={pdfName} />}
        fileName={`${filename}.pdf`}
        style={elements.length === 0 ? { cursor: 'not-allowed', opacity: '.5', pointerEvents: 'none' } : null}
      >
        {
          ({ url, loading, error }) => {
            if (url) {
              setTimeout(() => setPreviewUrl(url));
            }
            if (!isEmpty(error)) {
              toast.error(`Error while rendering PDF: ${error}. Please undo last few actions`);
            }
            if (loading) {
              return (
                <Button
                  text="Preparing PDF"
                  type="secondary"
                  disabled
                />
              );
            }
            return (
              <Button
                leftIcon={<FiDownload size={16} />}
                text="Download PDF"
                type="primary icon"
                disabled={elements.length === 0}
              />
            );
          }
        }
      </PDFDownloadLink>
    </ErrorBoundary>
  </HorList>
);

PDFActions.propTypes = {
  elements: PropTypes.arrayOf(PropTypes.object).isRequired,
  pdfDesign: PropTypes.shape(pdfDesignPropTypes).isRequired,
  pdfName: PropTypes.string.isRequired,
  filename: PropTypes.string.isRequired,
  setPreviewUrl: PropTypes.func.isRequired,
};

export default PDFActions;
