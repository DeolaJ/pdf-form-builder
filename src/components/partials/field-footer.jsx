/* eslint-disable prefer-template */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { FiHeart } from 'react-icons/fi';

const FieldFooterWrapper = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  padding: ${(props) => (
    props.previewState
      ? `${props.footerPadding * 2}px 1.5rem`
      : '2rem'
  )};
`;

const FooterLogo = styled.div`
  text-align: ${(props) => props.alignment};

  img {
    height: ${(props) => (props.logoWidth + 'px')}
  }
`;

const FooterText = styled.p`
  text-align: ${(props) => props.footerAlignment};
  color: ${(props) => props.formColor};
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
`;

const FooterWidth = styled.div`
  width: ${(props) => `${props.customFormWidth}%`};
  margin: ${(props) => (
    (props.customFormWidth < 100)
      ? '0 auto'
      : null
  )};
`;

const FieldFooter = ({
  logoPlacement,
  logoImage,
  logoAlignment,
  footerAlignment = fieldFooterDefaultProps.footerAlignment,
  footerBackgroundColor = fieldFooterDefaultProps.footerBackgroundColor,
  footerColor = fieldFooterDefaultProps.footerColor,
  footerPadding = fieldFooterDefaultProps.footerPadding,
  previewState = fieldFooterDefaultProps.previewState,
  customFormWidth = fieldFooterDefaultProps.customFormWidth,
  logoWidth = fieldFooterDefaultProps.logoWidth,
  formColor = fieldFooterDefaultProps.formColor,
}) => (
  <FieldFooterWrapper
    footerBackgroundColor={footerBackgroundColor}
    footerPadding={footerPadding}
    previewState={previewState}
  >
    <FooterWidth
      customFormWidth={customFormWidth}
    >
      {
        logoPlacement === 'footer' && (
          <FooterLogo
            alignment={logoAlignment}
            logoWidth={logoWidth}
          >
            <img
              src={logoImage}
              alt="user logo"
            />
          </FooterLogo>
        )
      }
      <FooterText
        footerColor={footerColor}
        formColor={formColor}
        footerAlignment={footerAlignment}
      >
        <span>
          Made with
        </span>
        <FiHeart size={11} />
        <span>
          on PDF Builder
        </span>
      </FooterText>
    </FooterWidth>
  </FieldFooterWrapper>
);

const fieldFooterDefaultProps = {
  footerAlignment: '',
  footerBackgroundColor: '',
  footerColor: '',
  formColor: '',
  footerPadding: -1,
  previewState: false,
  customFormWidth: 100,
  logoWidth: 50,
};

FieldFooter.propTypes = {
  logoImage: PropTypes.string.isRequired,
  logoPlacement: PropTypes.string.isRequired,
  logoAlignment: PropTypes.string.isRequired,
  footerAlignment: PropTypes.string,
  footerBackgroundColor: PropTypes.string,
  footerColor: PropTypes.string,
  formColor: PropTypes.string,
  footerPadding: PropTypes.number,
  previewState: PropTypes.bool,
  customFormWidth: PropTypes.number,
  logoWidth: PropTypes.number,
};

export default FieldFooter;
