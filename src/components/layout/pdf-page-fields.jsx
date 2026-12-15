/* eslint-disable prefer-template */
/* eslint-disable max-lines */
/* eslint-disable max-statements */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import isEqual from 'lodash/isEqual';
import styled from '@emotion/styled';
import { Droppable } from '@hello-pangea/dnd';
import FieldCard from '../partials/field-card';
import QuickFieldAdd from './connect-layouts/connect-quick-field-add';
import FieldDropPlaceholder from './field-drop-placeholder';
import PageFieldCard from '../partials/page-field-card';
import FieldTitle from '../partials/field-title';
import FieldFooter from '../partials/field-footer';
import {
  setPDFStyles, setPDFPageStyles,
} from '../../lib/page-field-constants';
import pdfDesignPropTypes from '../partials/prop-types/design-proptypes';

const PageWrapper = styled.div`
  font-family: ${(props) => props.formFont && props.formFont.family};
  background: ${(props) => (props.previewState ? props.bodyBackground : 'white')};
  direction: ${(props) => props.previewState && props.pdfDirection};
  padding: ${(props) => (
    !props.previewState
      ? '3.5rem 3.825rem'
      : `0 0 ${props.footerLogo ? ('calc(' + props.logoWidth + 'px + 5rem)') : '6rem'}`
  )};
  min-height: 841px;
  width: 100%;
  margin: 0 auto;
  max-width: 800px;
  position: relative;

  * {
    font-family: ${(props) => props.formFont && props.formFont.family};
  }
`;

const FieldsListWrapper = styled.div`
  margin-bottom: 2rem;
`;

const FieldsPreviewWrapper = styled.div`
  margin: ${(props) => props.previewState && '0 auto'};
  width: ${(props) => props.previewState && `${props.customFormWidth}%`};
  padding: ${(props) => props.previewState && `${props.formBodyPadding * 2}px 1.5rem`};
`;

const ControlRefWrapper = styled.div`
  margin-bottom: 1rem;
`;

const PDFPageFields = ({
  elements, pdfDesign, deleteElement, duplicateElement, editFieldControl,
  pageInfo, doSetPageInfo, previewState, controlClicked,
}) => {
  const [localPdfDesign, setLocalPdfDesign] = useState(pdfDesign);
  const fieldStyles = useRef(null);
  const pageStyles = useRef(null);
  const controlRef = useRef(null);

  fieldStyles.current = setPDFStyles(pdfDesign);
  pageStyles.current = setPDFPageStyles(pdfDesign);

  const updatePdfStyles = useRef((design) => {
    fieldStyles.current = setPDFStyles(design);
    pageStyles.current = setPDFPageStyles(design);
  });

  const scrollIntoView = () => {
    if (controlRef.current) {
      controlRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    if (pdfDesign.old.form_font.family) {
      // Dynamically import webfontloader only on client side
      import('webfontloader').then((WebFont) => {
        WebFont.default.load({
          google: {
            families: [pdfDesign.old.form_font.family + ':400,500,700'],
          },
        });
      }).catch((error) => {
        console.warn('Failed to load webfontloader:', error);
      });
    }
  }, [localPdfDesign.old.form_font.family]);

  useEffect(() => {
    if (!isEqual(pdfDesign, localPdfDesign)) {
      setLocalPdfDesign(pdfDesign);
    }
  }, [pdfDesign]);

  useEffect(() => {
    if (controlClicked) {
      scrollIntoView();
    }
  }, [controlClicked]);

  useEffect(() => updatePdfStyles.current(localPdfDesign), [localPdfDesign]);

  if (previewState) {
    return (
      <PageWrapper
        formFont={pageStyles.current.formFont}
        bodyBackground={pageStyles.current.bodyBackground}
        pdfDirection={pageStyles.current.pdfDirection}
        previewState={previewState}
        logoWidth={pdfDesign.design.logo_width}
        footerLogo={pdfDesign.design.logo_placement === 'footer'}
      >
        <FieldTitle
          pageInfo={pageInfo}
          doSetPageInfo={doSetPageInfo}
          logoPlacement={pdfDesign.design.logo_placement}
          logoWidth={pdfDesign.design.logo_width}
          logoImage={pdfDesign.old.custom_logo_image}
          logoAlignment={pdfDesign.old.custom_logo_alignment}
          formTitleFontSize={pageStyles.current.formTitleFontSize}
          underlineTitle={pageStyles.current.underlineTitle}
          headerAlignment={pageStyles.current.headerAlignment}
          headerBackgroundColor={pageStyles.current.headerBackgroundColor}
          headerColor={pageStyles.current.headerColor}
          headerPadding={pageStyles.current.headerPadding}
          customFormWidth={pageStyles.current.customFormWidth}
          previewState
        />
        <FieldsPreviewWrapper
          customFormWidth={pageStyles.current.customFormWidth}
          formBodyPadding={pageStyles.current.formBodyPadding}
          previewState={previewState}
        >
          {
            elements.length > 0 && elements.map((element) => (
              <PageFieldCard
                key={element.internal_id}
                ctrl={element}
                fieldStyles={fieldStyles.current}
              />
            ))
          }
        </FieldsPreviewWrapper>
        <FieldFooter
          logoPlacement={pdfDesign.design.logo_placement}
          logoImage={pdfDesign.old.custom_logo_image}
          logoWidth={pdfDesign.design.logo_width}
          customFormWidth={pageStyles.current.customFormWidth}
          logoAlignment={pdfDesign.old.custom_logo_alignment}
          footerAlignment={pageStyles.current.footerAlignment}
          footerBackgroundColor={pageStyles.current.footerBackgroundColor}
          footerColor={pageStyles.current.footerColor}
          formColor={pageStyles.current.formColor}
          footerPadding={pageStyles.current.footerPadding}
          previewState
        />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <FieldTitle
        pageInfo={pageInfo}
        doSetPageInfo={doSetPageInfo}
        logoPlacement={pdfDesign.design.logo_placement}
        logoImage={pdfDesign.old.custom_logo_image}
        logoAlignment={pdfDesign.old.custom_logo_alignment}
      />
      <Droppable
        droppableId="fields-list"
      >
        {(provided, snapshot) => (
          <FieldsListWrapper
            ref={provided.innerRef}
            {...provided.droppableProps}
            isDraggingOver={snapshot.isDraggingOver}
          >
            {
              elements.length === 0 && (
                <FieldDropPlaceholder />
              )
            }
            {
              elements.length > 0 && elements.map((element, index) => (
                <FieldCard
                  key={element.internal_id}
                  type="page"
                  id={element.internal_id}
                  index={index}
                  ctrl={element}
                  deleteElement={deleteElement}
                  duplicateElement={duplicateElement}
                  editFieldControl={editFieldControl}
                />
              ))
            }
            {provided.placeholder}
          </FieldsListWrapper>
        )}
      </Droppable>
      <ControlRefWrapper ref={controlRef} />
      <QuickFieldAdd />
    </PageWrapper>
  );
};

PDFPageFields.propTypes = {
  elements: PropTypes.arrayOf(PropTypes.object).isRequired,
  duplicateElement: PropTypes.func.isRequired,
  deleteElement: PropTypes.func.isRequired,
  editFieldControl: PropTypes.func.isRequired,
  pdfDesign: PropTypes.shape(pdfDesignPropTypes).isRequired,
  pageInfo: PropTypes.shape({
    pdfName: PropTypes.string,
  }).isRequired,
  doSetPageInfo: PropTypes.func.isRequired,
  previewState: PropTypes.bool.isRequired,
  controlClicked: PropTypes.string.isRequired,
};

export default PDFPageFields;
