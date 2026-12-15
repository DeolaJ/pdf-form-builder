/* eslint-disable max-statements */
/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import { StyleSheet } from '@react-pdf/renderer';

// Pixels, percentages are allowed as units
export const radioWidth = '14px';
export const miniWidth = '14px';
const formColorDefault = '#252525';
export const pdfFieldConstants = StyleSheet.create({
  labeledButton: {
    backgroundColor: '#D0CEDC',
    color: formColorDefault,
  },
  labeledBorderRight: {
    borderLeft: '0',
  },
  labeledRadiusRight: {
    borderBottomLeftRadius: '0',
    borderTopLeftRadius: '0',
  },
  labeledBorderLeft: {
    borderRight: '0',
  },
  labeledRadiusLeft: {
    borderBottomRightRadius: '0',
    borderTopRightRadius: '0',
  },
  dateFieldWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dateRangeWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateRangeSubWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: '10px',
  },
  dateRangeItem: {
    flex: '1',
    marginRight: '6px',
  },
  dateRangeField: {
    width: '34px',
  },
  dateRangeLabel: {
    marginBottom: '5px',
  },
  matrixRadio: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
  },
  matrixStar: {
    width: '14px',
  },
  smileyWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  smileyImage: {
    width: '30px',
    marginRight: '14px',
  },
  scaleWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  scaleImageWrapper: {
    padding: '0 7px',
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  scaleImage: {
    width: '22px',
    margin: '0 5px',
    marginHorizontal: '2px',
    paddingVertical: '4px',
    paddingHorizontal: '4px',
    objectFit: 'cover',
  },
  imageChoiceWrapper: {
    padding: '7px 0 2px',
  },
  imageChoiceInlineWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: '14px',
  },
  imageChoice: {
    marginBottom: '14px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  imageChoiceOptionWrapper: {
    marginLeft: '2px',
    marginBottom: '14px',
  },
  largeImage: {
    paddingRight: '40%',
  },
  mediumImage: {
    paddingRight: '55%',
  },
  smallImage: {
    paddingRight: '70%',
  },
  largeMedia: {
  },
  mediumMedia: {
  },
  smallMedia: {
  },
  imageChoiceLabel: {
    fontSize: '11px',
    display: 'block',
    marginBottom: '7px',
  },
  imageChoiceOption: {
    width: '100%',
  },
  imageChoiceRating: {
    width: '14px',
    marginRight: '7px',
  },
  // Radio and Checkbox
  selectOption: {
    flex: 1,
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '0',
  },
  selectWrapper: {
    padding: '5px 0',
  },
  selectWrapperInline: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  selectImage: {
  },
  selectOptionLabel: {
    marginLeft: '7px',
  },
  miniSelectImage: {
    width: miniWidth,
  },
  otherOptionWrapper: {
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  otherOptionLabel: {
    fontSize: '11px',
  },
  otherOptionField: {
    maxWidth: '300px',
    marginLeft: '8px',
    width: '100%',
    fontSize: '9px',
    height: '25px',
    padding: '4px 8px',
    flex: '0 0 50%',
  },
  phoneCode: {
    textTransform: 'uppercase',
  },
  tableHead: {
    display: 'table-row-group',
    borderColor: 'inherit',
  },
  tableBody: {
    display: 'table-row-group',
  },
  mediaImage: {
    objectFit: 'cover',
    maxHeight: '600px',
    width: '100%',
    flexShrink: 1,
    display: 'block',
  },
  leftMedia: {
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    marginBottom: '20px',
    marginTop: '20px',
  },
  centerMedia: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: '20px',
    marginTop: '20px',
  },
  rightMedia: {
    display: 'flex',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginBottom: '20px',
    marginTop: '20px',
  },
  leftMediasmallMedia: {
    paddingRight: '55%',
  },
  leftMediamediumMedia: {
    paddingRight: '30%',
  },
  rightMediasmallMedia: {
    paddingLeft: '55%',
  },
  rightMediamediumMedia: {
    paddingLeft: '30%',
  },
  centerMediasmallMedia: {
    paddingHorizontal: '28.5%',
  },
  centerMediamediumMedia: {
    paddingHorizontal: '15%',
  },
  rowWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'no-wrap',
  },
  rowFieldWrapper: {
    flex: 1,
    paddingRight: '7px',
  },
  requiredText: {
    fontSize: '9px',
    color: 'black',
    opacity: '.7',
  },
});

export const setPDFStyles = (pdfDesign) => {
  const { old, design } = pdfDesign;
  const {
    form_text_color: formTextColor,
    form_font_size: formFontSize,
    form_font: formFont,
  } = old;
  const {
    form_body_label_color: formBodyLabelColor,
    form_body_label_transform: formBodyLabelTransform,
    form_field_background_color: formFieldBackgroundColor,
    form_field_border_color: formFieldBorderColor,
    label_orientation: labelOrientation,
    form_field_border_radius: formFieldBorderRadius,
  } = design;

  const fieldBorderColor = formFieldBorderColor || 'black';
  const sideLayout = labelOrientation === 'side-by-side';
  const fieldPadding = '6px 10px';
  const fieldHeight = '31px';
  const miniFieldHeight = '25px';
  const miniFieldPadding = '4px 8px';
  const formColor = formBodyLabelColor || formTextColor;
  const fieldBorder = `1px solid ${fieldBorderColor}`;
  const labelTransform = formBodyLabelTransform === 'uppercase';
  const fontBolder = formFont.files['700'] ? `${formFont.family}-bolder` : null;
  const fontBold = formFont.files['500'] ? `${formFont.family}-bold` : null;
  const fontSemiBold = formFont.files['600'] ? `${formFont.family}-semibold` : null;
  const font = formFont.files.regular ? `${formFont.family}` : null;

  const newPDFStyles = StyleSheet.create({
    viewWrapper: {
      display: sideLayout ? 'flex' : null,
      justifyContent: sideLayout ? 'space-between' : null,
      flexDirection: sideLayout ? 'row' : null,
      alignItems: sideLayout ? 'flex-start' : null,
      marginBottom: '20px',
      width: '100%',
      flexWrap: sideLayout ? 'wrap' : null,
    },
    viewWrapperNoSide: {
      marginBottom: '20px',
      width: '100%',
    },
    label: {
      color: formColor,
      textTransform: labelTransform ? 'uppercase' : null,
      fontSize: `${formFontSize}px`,
      flex: sideLayout ? '0 0 30%' : null,
      marginRight: sideLayout ? '3%' : null,
      fontFamily: fontBold || fontSemiBold || font,
      fontWeight: '500',
      marginBottom: !sideLayout ? '10px' : null,
      width: !sideLayout ? '100%' : null,
    },
    labelNoSide: {
      color: formColor,
      textTransform: labelTransform ? 'uppercase' : null,
      fontSize: `${formFontSize}px`,
      fontWeight: '500',
      marginBottom: '8px',
      fontFamily: fontBold || fontSemiBold || font,
    },
    miniLabel: {
      fontSize: `${+formFontSize - 2}px`,
      color: formColor,
      textTransform: labelTransform ? 'uppercase' : null,
    },
    field: {
      backgroundColor: formFieldBackgroundColor,
      border: fieldBorder,
      borderRadius: `${formFieldBorderRadius}px`,
      fontSize: `${formFontSize}px`,
      padding: fieldPadding,
      flexGrow: sideLayout ? '1' : null,
      width: !sideLayout ? '100%' : null,
      height: fieldHeight,
    },
    miniField: {
      fontSize: `${+formFontSize - 2}px`,
      padding: miniFieldPadding,
      height: miniFieldHeight,
    },
    subtext: {
      marginLeft: sideLayout ? '33%' : null,
      paddingLeft: sideLayout ? '10px' : null,
      width: !sideLayout ? '100%' : null,
      fontSize: `${+formFontSize - 3}px`,
      opacity: '.8',
      color: formColor,
      marginTop: '5px',
    },
    subtextNoSide: {
      fontSize: `${+formFontSize - 3}px`,
      opacity: '.8',
      color: formColor,
      marginTop: '5px',
    },
    labeledLabel: {
      color: formColor,
      borderRadius: `${formFieldBorderRadius}px`,
      padding: '10px 11px 8px 11px',
      border: fieldBorder,
      fontWeight: '500',
      fontFamily: fontBold || fontSemiBold || font,
      backgroundColor: 'transparent',
      fontSize: `${formFontSize - 2}px`,
    },
    signaturePad: {
      borderBottom: fieldBorder,
      backgroundColor: 'white',
      height: '50px',
      width: !sideLayout ? '100%' : null,
      flexGrow: sideLayout ? '1' : null,
    },
    headerWrapper: {
      fontSize: `${+formFontSize + 6}px`,
      marginTop: '10px',
      fontWeight: '700',
      fontFamily: fontBolder || fontSemiBold || fontBold || font,
      lineHeight: '1.5',
      marginBottom: '10px',
      color: formColor,
    },
    headerWrapperDivider: {
      paddingBottom: '2px',
      borderBottom: `1px solid ${formColor}`,
    },
    descriptionText: {
      color: formColor,
      fontSize: `${formFontSize}px`,
      lineHeight: '1.5',
    },
    tableWrapper: {
      fontSize: `${formFontSize - 2}px`,
      marginTop: '5px',
      display: 'table',
      border: fieldBorder,
      borderRadius: `${formFieldBorderRadius}px`,
    },
    tableHeadRow: {
      display: 'flex',
      color: formColor,
      fontFamily: fontBold || fontSemiBold || font,
      alignItems: 'center',
      flexDirection: 'row',
      borderBottom: fieldBorder,
    },
    tableHeadCol: {
      padding: '14px 6px',
      height: '100%',
    },
    tableBodyRow: {
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'row',
      borderBottom: fieldBorder,
    },
    tableBodyCol: {
      padding: '18px 6px',
      height: '100%',
    },
    labeledWrapper: {
      display: 'flex',
      justifyContent: 'flex-start',
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    labeledField: {
      backgroundColor: formFieldBackgroundColor,
      padding: fieldPadding,
      flex: '1',
      flexGrow: '2',
      minWidth: '25%',
      height: '34px',
    },
    sideContainers: {
      width: !sideLayout ? '100%' : null,
      flex: sideLayout ? '1 0 67%' : null,
    },
    otherOptionSide: {
      marginLeft: sideLayout ? '33%' : null,
      paddingLeft: '10px',
      marginTop: '5px',
    },
    radio: {
      height: '14px',
      width: '14px',
      borderRadius: '50%',
      border: fieldBorder,
    },
    checkbox: {
      height: '14px',
      width: '14px',
      borderRadius: '2px',
      border: fieldBorder,
    },
  });
  return newPDFStyles;
};

export const setPDFPageStyles = (pdfDesign) => {
  const { old, design } = pdfDesign;
  const {
    custom_logo_alignment: customLogoAlignment,
    form_font: formFont,
    form_title_font_size: formTitleFontSize,
    underline_title: underlineTitle,
    form_text_color: formTextColor,
  } = old;
  const {
    custom_form_width: customFormWidth,
    logo_placement: logoPlacement,
    logo_width: logoWidth,
    header_alignment: headerAlignment,
    header_background_color: headerBackgroundColor,
    header_color: headerColor,
    header_padding: headerPadding,
    footer_alignment: footerAlignment,
    footer_color: footerColor,
    footer_padding: footerPadding,
    form_background_type: formBackgroundType,
    form_background: formBackground,
    form_background_image: formBackgroundImage,
    form_body_padding: formBodyPadding,
    form_direction: formDirection,
  } = design;

  const bodyBackground = formBackgroundType === 'fill' ? formBackground : formBackgroundImage;
  const pdfDirection = formDirection === 'rtl' ? 'rtl' : null;
  let logoAlignment;
  if (customLogoAlignment === 'center') {
    logoAlignment = 'center';
  }
  if (customLogoAlignment === 'left') {
    logoAlignment = 'flex-start';
  }
  if (customLogoAlignment === 'right') {
    logoAlignment = 'flex-end';
  }
  const formHeaderColor = headerColor || formTextColor;
  const footerLogo = logoPlacement === 'footer';
  const fontBolder = formFont.files['700'] ? `${formFont.family}-bolder` : null;
  const fontBold = formFont.files['500'] ? `${formFont.family}-bold` : null;
  const fontSemiBold = formFont.files['600'] ? `${formFont.family}-semibold` : null;
  const font = formFont.files.regular ? `${formFont.family}` : null;

  const newPDFPageStyles = StyleSheet.create({
    pdfPage: {
      backgroundColor: bodyBackground,
      paddingBottom: footerLogo ? `${logoWidth + 50}px` : '50px',
    },
    page: {
      backgroundColor: bodyBackground,
      direction: pdfDirection,
      fontFamily: font,
      fontWeight: '400',
    },
    logoWrapper: {
      dispay: 'flex',
      alignItems: logoAlignment,
      marginBottom: '10px',
    },
    logo: {
      width: !footerLogo ? `${logoWidth}px` : null,
      height: footerLogo ? `${logoWidth}px` : null,
    },
    header: {
      textAlign: headerAlignment,
      padding: `${headerPadding}px 24px`,
      marginBottom: `${headerPadding}px`,
      backgroundColor: headerBackgroundColor,
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    title: {
      color: formHeaderColor,
      fontSize: `${formTitleFontSize}px`,
      fontWeight: '700',
      fontFamily: fontBolder || fontSemiBold || fontBold || font,
      lineHeight: '1.4',
      borderBottom: underlineTitle ? `1px solid ${formHeaderColor}` : null,
    },
    body: {
      padding: `${+formBodyPadding * 2}px 24px`,
      display: 'flex',
      alignItems: 'center',
    },
    footer: {
      padding: `${footerPadding}px 24px`,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      textAlign: footerAlignment || 'center',
      color: footerColor || 'grey',
      fontFamily: font,
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    },
    sectionWrapper: {
      width: `${customFormWidth}%`,
    },
    headerPlaceholder: {
      height: '24px',
    },
  });
  return newPDFPageStyles;
};

export const defaultFont = {
  category: 'sans-serif',
  family: 'Roboto',
  files: {
    100: 'http://fonts.gstatic.com/s/roboto/v20/KFOkCnqEu92Fr1MmgWxPKTM1K9nz.ttf',
    300: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmSU5vAx05IsDqlA.ttf',
    500: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmEU9vAx05IsDqlA.ttf',
    700: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmWUlvAx05IsDqlA.ttf',
    900: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmYUtvAx05IsDqlA.ttf',
    '100italic': 'http://fonts.gstatic.com/s/roboto/v20/KFOiCnqEu92Fr1Mu51QrIzcXLsnzjYk.ttf',
    '300italic': 'http://fonts.gstatic.com/s/roboto/v20/KFOjCnqEu92Fr1Mu51TjARc9AMX6lJBP.ttf',
    regular: 'http://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf',
    italic: 'http://fonts.gstatic.com/s/roboto/v20/KFOkCnqEu92Fr1Mu52xPKTM1K9nz.ttf',
    '500italic': 'http://fonts.gstatic.com/s/roboto/v20/KFOjCnqEu92Fr1Mu51S7ABc9AMX6lJBP.ttf',
  },
  kind: 'webfonts#webfont',
  lastModified: '2019-07-24',
  subsets: ['cyrillic', 'cyrillic-ext', 'greek', 'greek-ext', 'latin', 'latin-ext', 'vietnamese'],
  variants: ['100', '100italic', '300', '300italic', 'regular', 'italic', '500', '500italic', '700', '700italic', '900', '900italic'],
  version: 'v20',
};

export default {
  radioWidth,
  pdfFieldConstants,
  setPDFStyles,
  setPDFPageStyles,
  defaultFont,
};
