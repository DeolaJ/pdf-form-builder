/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */

// Pixels, percentages are allowed as units
const radioWidth = '25px';
const fieldPadding = '9px 14px';

export const setPDFStyles = (pdfDesign) => {
  const { old, design } = pdfDesign;
  const {
    form_text_color: formTextColor,
    form_font_size: fontSize,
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
  const formColor = formBodyLabelColor || formTextColor;
  const fieldBorder = `1px solid ${fieldBorderColor}`;
  const labelTransform = formBodyLabelTransform === 'uppercase' ? 'uppercase' : null;
  const formFontSize = +fontSize;

  const newPDFStyles = {
    formTextColor,
    formFontSize,
    formFont,
    formBodyLabelColor,
    formBodyLabelTransform,
    formFieldBackgroundColor,
    formFieldBorderColor,
    labelOrientation,
    formFieldBorderRadius,
    sideLayout,
    formColor,
    fieldBorder,
    labelTransform,
    fieldPadding,
    radioWidth,
  };

  return newPDFStyles;
};

export const setPDFPageStyles = (pdfDesign) => {
  const { old, design } = pdfDesign;
  const {
    custom_logo_alignment: customLogoAlignment,
    form_font: formFont,
    form_text_color: formTextColor,
    form_title_font_size: formTitleFontSize,
    underline_title: underlineTitle,
  } = old;
  const {
    custom_form_width: customFormWidth,
    header_alignment: headerAlignment,
    header_background_color: headerBackgroundColor,
    header_color: headerColor,
    header_padding: headerPadding,
    footer_alignment: footerAlignment,
    footer_background_color: footerBackgroundColor,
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

  const newPDFPageStyles = {
    customLogoAlignment,
    formFont,
    formTitleFontSize,
    underlineTitle,
    customFormWidth,
    headerAlignment,
    headerBackgroundColor,
    headerColor,
    headerPadding,
    footerAlignment,
    footerBackgroundColor,
    footerColor,
    footerPadding,
    formBackgroundType,
    formBackground,
    formBackgroundImage,
    formBodyPadding,
    formDirection,
    bodyBackground,
    pdfDirection,
    formTextColor,
  };

  return newPDFPageStyles;
};

export default {
  radioWidth,
  setPDFStyles,
  setPDFPageStyles,
};
