/* eslint-disable prefer-template */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import {
  Document, Page, View, Text, Image, Font,
} from '@react-pdf/renderer';
import PDFFieldCard from '../partials/pdf-field-card';
import {
  pdfFieldConstants, setPDFStyles, setPDFPageStyles,
} from '../../lib/pdf-field-constants';
import pdfDesignPropTypes from '../partials/prop-types/design-proptypes';

const DownloadPDFRender = ({
  elements, pdfDesign, pdfName,
}) => {
  const {
    old: { form_font: currentFont, custom_logo_image: logoImage },
    design: { logo_placement: logoPlacement },
  } = pdfDesign;

  const pdfFieldStyles = setPDFStyles(pdfDesign);
  const pdfPageStyles = setPDFPageStyles(pdfDesign);

  if (currentFont.files.regular) {
    const fontLink = currentFont.files.regular.replace('http', 'https');
    Font.register({
      family: currentFont.family,
      fonts: [
        { src: fontLink, fontWeight: 400 },
      ],
    });
  }

  if (currentFont.files['500']) {
    const fontLink = currentFont.files['500'].replace('http', 'https');
    Font.register({
      family: currentFont.family + '-bold',
      fonts: [
        { src: fontLink, fontWeight: 500 },
      ],
    });
  }

  if (currentFont.files['600']) {
    const fontLink = currentFont.files['600'].replace('http', 'https');
    Font.register({
      family: currentFont.family + '-semibold',
      fonts: [
        { src: fontLink, fontWeight: 600 },
      ],
    });
  }

  if (currentFont.files['700']) {
    const fontLink = currentFont.files['700'].replace('http', 'https');
    Font.register({
      family: currentFont.family + '-bolder',
      fonts: [
        { src: fontLink, fontWeight: 700 },
      ],
    });
  }

  return (
    <>
      <Document>
        <Page
          wrap
          style={pdfPageStyles.pdfPage}
        >
          <View
            style={pdfPageStyles.page}
          >
            {
              ((pdfName.length > 0) || ((logoImage.length > 0) && (logoPlacement === 'header'))) ? (
                <View
                  fixed
                  style={pdfPageStyles.header}
                >
                  <View
                    fixed
                    style={pdfPageStyles.sectionWrapper}
                  >
                    {
                      (logoImage.length > 0) && (logoPlacement === 'header') && (
                        <View
                          style={pdfPageStyles.logoWrapper}
                        >
                          {
                            logoPlacement === 'header' && (
                              <Image
                                style={pdfPageStyles.logo}
                                src={logoImage}
                                alt="user logo"
                              />
                            )
                          }
                        </View>
                      )
                    }
                    <Text
                      style={[
                        pdfPageStyles.title,
                        !pdfName && { borderBottom: 'none' },
                      ]}
                    >
                      {pdfName}
                    </Text>
                  </View>
                </View>
              ) : (
                <View
                  fixed
                  style={pdfPageStyles.headerPlaceholder}
                >
                  <Text />
                </View>
              )
            }
            <View
              style={pdfPageStyles.body}
            >
              <View
                style={pdfPageStyles.sectionWrapper}
              >
                {
                  elements.length > 0 && elements.map((field) => (
                    <PDFFieldCard
                      key={field.internal_id}
                      ctrl={field}
                      pdfFieldConstants={pdfFieldConstants}
                      pdfFieldStyles={pdfFieldStyles}
                    />
                  ))
                }
              </View>
            </View>
          </View>
          <View
            fixed
            style={pdfPageStyles.footer}
          >
            <View
              style={pdfPageStyles.sectionWrapper}
            >
              <View
                style={pdfPageStyles.logoWrapper}
              >
                {
                  logoPlacement === 'footer' && logoImage.length > 0 && (
                    <Image
                      style={pdfPageStyles.logo}
                      src={logoImage}
                      alt="user logo"
                    />
                  )
                }
              </View>
            </View>
          </View>
        </Page>
      </Document>
    </>
  );
};

DownloadPDFRender.propTypes = {
  elements: PropTypes.arrayOf(PropTypes.object).isRequired,
  pdfDesign: PropTypes.shape(pdfDesignPropTypes).isRequired,
  pdfName: PropTypes.string.isRequired,
};

export default DownloadPDFRender;
