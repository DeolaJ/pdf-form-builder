/* eslint-disable prefer-template */
/* eslint-disable max-lines-per-function */
import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import PDFPageFields from './connect-layouts/connect-pdf-page-fields';
import FieldListReset from './connect-layouts/connect-field-list-reset';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const PDFPageWrapper = styled.div`
  padding: 0;
  background: transparent;
  margin: 0 2.5rem;
  transition: width 500ms cubic-bezier(0.42, 0, 0.25, 0.92);
  width: ${(props) => (
    props.active
      ? 'calc(70% - 5rem)'
      : 'calc(100% - 210px - 5rem)'
  )};
  width: ${(props) => (
    props.pdf
      ? 'calc(100% - 5rem)'
      : null
  )};
  min-height: ${(props) => (
    props.pdf
      ? '100vh'
      : null
  )};
  max-height: ${(props) => ('calc(100vh - ' + props.maxHeight + 'px)')};
  overflow-y: scroll;
  position: relative;
  z-index: 10;
`;

const PDFPage = ({
  active, deleteElement, duplicateElement, editFieldControl,
  previewState,
}) => {
  const [height, setHeight] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    const pdfPageHeight = pageRef.current.getBoundingClientRect().top + window.scrollY;
    if (height !== pdfPageHeight) {
      setHeight(pdfPageHeight);
    }
  });

  return (
    <PDFPageWrapper
      active={active}
      maxHeight={height}
      ref={pageRef}
    >
      <ErrorBoundary
        undo
      >
        <FieldListReset>
          <PDFPageFields
            deleteElement={deleteElement}
            duplicateElement={duplicateElement}
            editFieldControl={editFieldControl}
            previewState={previewState}
          />
        </FieldListReset>
      </ErrorBoundary>
    </PDFPageWrapper>
  );
};

PDFPage.propTypes = {
  active: PropTypes.bool.isRequired,
  duplicateElement: PropTypes.func.isRequired,
  deleteElement: PropTypes.func.isRequired,
  editFieldControl: PropTypes.func.isRequired,
  previewState: PropTypes.bool.isRequired,
};

export default PDFPage;
