/* eslint-disable max-lines-per-function */
import React, { useEffect, createRef } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import debounce from 'lodash/debounce';
import { FiPlay } from 'react-icons/fi';
import HeaderContainer from '../partials/header-container';
import PDFActions from './pdf-actions';
import TopControls from './top-controls';
import Nav from './nav';
import Button from '../partials/button';
import pdfDesignPropTypes from '../partials/prop-types/design-proptypes';
import DummyPDFActions from './dummy-pdf-actions';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const PreviewLink = styled.a`
  + button {
    margin-left: 1rem;
  }
`;

const StickyHeader = ({
  activeRedo, activeUndo, pdfName, undoProgress, redoProgress, isMobile,
  elements, pdfDesign, doRestartPDFEdit, setMobileState,
  resetFinalPDF,
}) => {
  const previewLinkRef = createRef();

  const resetPreview = debounce(() => {
    setMobileState();
  }, 1000);

  const setPreviewUrl = (url) => {
    if (url && previewLinkRef.current) {
      previewLinkRef.current.href = url;
    }
  };

  useEffect(() => {
    window.addEventListener('resize', resetPreview);
    setMobileState();

    return () => window.removeEventListener('resize', resetPreview);
  }, []);

  return (
    <>
      <Nav>
        {
          (elements.length > 0) ? (
            <>
              {
                !isMobile && (
                  <ErrorBoundary color="white">
                    <PDFActions
                      elements={elements}
                      pdfDesign={pdfDesign}
                      key={resetFinalPDF}
                      pdfName={pdfName}
                      setPreviewUrl={setPreviewUrl}
                      filename={`${(pdfName.length > 10) ? `${pdfName.substring(0, 10)}...` : `${pdfName || 'PDF-form'}`}`}
                    />
                  </ErrorBoundary>
                )
              }
            </>
          ) : (
            <DummyPDFActions />
          )
        }
      </Nav>
      {
        !isMobile && (
          <HeaderContainer sticky background="#43359B">
            <ErrorBoundary color="white">
              <TopControls
                activeUndo={activeUndo}
                activeRestart={elements.length > 0}
                activeRedo={activeRedo}
                undoProgress={undoProgress}
                redoProgress={redoProgress}
                doRestartPDFEdit={doRestartPDFEdit}
              />
            </ErrorBoundary>
            <PreviewLink
              ref={previewLinkRef}
              href=""
              target="_blank"
              rel="noopener noreferrer"
              style={
                elements.length === 0
                  ? { cursor: 'not-allowed', opacity: '.5', pointerEvents: 'none' }
                  : null
              }
            >

              <Button
                leftIcon={<FiPlay size={16} />}
                type="secondary"
                text="Preview"
                disabled={elements.length === 0}
              />
            </PreviewLink>
          </HeaderContainer>
        )
      }
    </>
  );
};

StickyHeader.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  activeUndo: PropTypes.bool.isRequired,
  activeRedo: PropTypes.bool.isRequired,
  setMobileState: PropTypes.func.isRequired,
  undoProgress: PropTypes.func.isRequired,
  redoProgress: PropTypes.func.isRequired,
  elements: PropTypes.arrayOf(PropTypes.object).isRequired,
  pdfDesign: PropTypes.shape(pdfDesignPropTypes).isRequired,
  pdfName: PropTypes.string.isRequired,
  doRestartPDFEdit: PropTypes.func.isRequired,
  resetFinalPDF: PropTypes.string.isRequired,
};

export default StickyHeader;
