/* eslint-disable prefer-template */
/* eslint-disable max-lines-per-function */
import React, { useState, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import debounce from 'lodash/debounce';
import { FiEdit } from 'react-icons/fi';
import Button from './button';

const FieldTitleWrapper = styled.div`
  background-color: ${(props) => (
    props.previewState
      ? props.headerBackgroundColor
      : 'transparent'
  )};
  text-align: center;
  position: relative;
  padding: ${(props) => (
    props.previewState
      ? `${props.headerPadding * 2}px 1.5rem`
      : '.5rem 0 2rem'
  )};

  ${(props) => (props.isEmpty && props.previewState && `
    padding: 0 0 1.5rem;
    background-color: transparent;
  `)}
  
  input {
    padding: 1.65rem 0;
    text-align: center;
    width: 100%;
    font-size: 1.7rem;
    background: transparent;
    border: none;
    color: #252525;
    font-weight: 500;
    line-height: 2.125rem;
    transition: padding 300ms ease;

    &:focus {
      padding-left: 1.75rem;
      padding-right: 1.75rem;
      outline: 1px solid #1A3AAB;

      + button {
        display: none;
      }
    }
  }

  button {
    position: absolute;
    right: -2rem;
    top: 50%;
    transform: translateY(-50%);

    img {
      width: .875rem;
    }
  }
`;

const FieldTitleLogo = styled.div`
  text-align: ${(props) => props.alignment};
  margin-bottom: .5rem;

  img {
    width: ${(props) => (props.logoWidth + 'px')}
  }
`;

const FieldTitleText = styled.h2`
  margin: 0;
  font-size: ${(props) => `${props.formTitleFontSize}px`};
  text-align: ${(props) => props.headerAlignment};
  color: ${(props) => props.headerColor};

  ${(props) => (props.underlineTitle && `
    padding-bottom: 5px;
    border-bottom: 1px solid ${props.headerColor};
  `)};
`;

const TitleWidth = styled.div`
  width: ${(props) => `${props.customFormWidth}%`};
  margin: ${(props) => (
    (props.customFormWidth < 100)
      ? '0 auto'
      : null
  )};
  position: relative;
`;

const FieldTitle = ({
  pageInfo, doSetPageInfo, logoPlacement, logoImage, logoAlignment,
  formTitleFontSize = fieldTitleDefaultProps.formTitleFontSize,
  underlineTitle = fieldTitleDefaultProps.underlineTitle,
  headerAlignment = fieldTitleDefaultProps.headerAlignment,
  headerBackgroundColor = fieldTitleDefaultProps.headerBackgroundColor,
  headerColor = fieldTitleDefaultProps.headerColor,
  headerPadding = fieldTitleDefaultProps.headerPadding,
  previewState = fieldTitleDefaultProps.previewState,
  customFormWidth = fieldTitleDefaultProps.customFormWidth,
  logoWidth = fieldTitleDefaultProps.logoWidth,
}) => {
  const maximumLen = 140;
  const [pdfName, setPdfName] = useState(pageInfo.pdfName);

  const updatePDFTitle = useRef(debounce((value) => {
    if (pageInfo.pdfName !== value) {
      doSetPageInfo('pdfName', value);
    }
  }, 1000));

  useEffect(() => updatePDFTitle.current(pdfName), [pdfName]);

  const updateInputValue = (value) => {
    if (value.length > maximumLen) {
      setPdfName(value.substring(0, maximumLen));
      toast.error(`Maximum allowed title length is ${maximumLen} characters`);
    } else {
      setPdfName(value);
    }
  };

  useEffect(() => {
    // When PDF is cleared
    if (pageInfo.pdfName !== pdfName) {
      setPdfName(pageInfo.pdfName);
    }
  }, [pageInfo.pdfName]);

  return (
    <FieldTitleWrapper
      headerBackgroundColor={headerBackgroundColor}
      headerPadding={headerPadding}
      previewState={previewState}
      isEmpty={(pdfName.length === 0) && (logoImage.length === 0)}
    >
      <TitleWidth
        customFormWidth={customFormWidth}
      >
        {
          logoPlacement === 'header' && previewState && (
            <FieldTitleLogo
              alignment={logoAlignment}
              logoWidth={logoWidth}
            >
              {
                logoImage && (
                  <img
                    src={logoImage}
                    alt="user logo"
                  />
                )
              }
            </FieldTitleLogo>
          )
        }
        {
          previewState ? (
            <>
              {
                (pdfName.length > 0) && (
                  <FieldTitleText
                    formTitleFontSize={formTitleFontSize}
                    underlineTitle={pdfName && underlineTitle}
                    headerAlignment={headerAlignment}
                    headerColor={headerColor}
                  >
                    {pdfName}
                  </FieldTitleText>
                )
              }
            </>
          ) : (
            <>
              <input
                type="text"
                value={pdfName}
                placeholder="Add PDF Title"
                onChange={(e) => updateInputValue(e.target.value)}
                onBlur={(e) => updateInputValue(e.target.value)}
              />
              <Button
                type="icon"
                text={<FiEdit size={16} />}
                ariaLabel="Edit PDF title"
                disabled
              />
            </>
          )
        }
      </TitleWidth>
    </FieldTitleWrapper>
  );
};

const fieldTitleDefaultProps = {
  formTitleFontSize: -1,
  underlineTitle: false,
  headerAlignment: '',
  headerBackgroundColor: '',
  headerColor: '',
  headerPadding: -1,
  previewState: false,
  customFormWidth: 100,
  logoWidth: 50,
};

FieldTitle.propTypes = {
  pageInfo: PropTypes.shape({
    pdfName: PropTypes.string,
  }).isRequired,
  doSetPageInfo: PropTypes.func.isRequired,
  logoImage: PropTypes.string.isRequired,
  logoPlacement: PropTypes.string.isRequired,
  logoAlignment: PropTypes.string.isRequired,
  formTitleFontSize: PropTypes.number,
  underlineTitle: PropTypes.bool,
  headerAlignment: PropTypes.string,
  headerBackgroundColor: PropTypes.string,
  headerColor: PropTypes.string,
  headerPadding: PropTypes.number,
  previewState: PropTypes.bool,
  customFormWidth: PropTypes.number,
  logoWidth: PropTypes.number,
};

export default FieldTitle;
