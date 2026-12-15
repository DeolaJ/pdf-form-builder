import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import isEmpty from 'lodash/isEmpty';
import DesignSettings from './design-settings';
import pdfDesignPropTypes from '../partials/prop-types/design-proptypes';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const DesignTabWrapper = styled.div`
  padding: 1rem 2.25rem 8rem;
  background: white;
`;

class DesignTab extends PureComponent {
  componentDidMount() {
    const { doSetGoogleFonts, googleFonts } = this.props;
    if (isEmpty(googleFonts)) {
      doSetGoogleFonts();
    }
  }

  componentDidUpdate() {
    const { doSetGoogleFonts, googleFonts } = this.props;

    if (isEmpty(googleFonts)) {
      doSetGoogleFonts();
    }
  }

  render() {
    const {
      pdfDesign, setDesignOptions, googleFonts, loadingFonts,
      loadingFontsError,
    } = this.props;

    return (
      <DesignTabWrapper>
        <ErrorBoundary undo>
          <DesignSettings
            pdfDesign={pdfDesign}
            setDesignOptions={setDesignOptions}
            googleFonts={googleFonts}
            loadingFonts={loadingFonts}
            loadingFontsError={loadingFontsError}
          />
        </ErrorBoundary>
      </DesignTabWrapper>
    );
  }
}

DesignTab.propTypes = {
  pdfDesign: PropTypes.shape(pdfDesignPropTypes).isRequired,
  setDesignOptions: PropTypes.func.isRequired,
  googleFonts: PropTypes.arrayOf(PropTypes.object).isRequired,
  loadingFonts: PropTypes.bool.isRequired,
  loadingFontsError: PropTypes.string.isRequired,
  doSetGoogleFonts: PropTypes.func.isRequired,
};

export default DesignTab;
