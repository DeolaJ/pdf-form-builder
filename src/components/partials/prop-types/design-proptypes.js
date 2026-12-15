import PropTypes from 'prop-types';

const pdfDesignPropTypes = {
  old: PropTypes.shape({
    custom_logo_alignment: PropTypes.string,
    custom_logo_image: PropTypes.string,
    form_font: PropTypes.object,
    form_font_size: PropTypes.number,
    form_text_color: PropTypes.string,
    form_title_font_size: PropTypes.number,
    underline_title: PropTypes.bool,
  }),
  design: PropTypes.shape({
    custom_form_width: PropTypes.number,
    header_alignment: PropTypes.string,
    header_background_color: PropTypes.string,
    header_color: PropTypes.string,
    header_padding: PropTypes.number,
    footer_alignment: PropTypes.string,
    footer_background_color: PropTypes.string,
    footer_color: PropTypes.string,
    footer_padding: PropTypes.number,
    form_background: PropTypes.string,
    form_background_image: PropTypes.string,
    form_body_label_color: PropTypes.string,
    form_body_label_transform: PropTypes.string,
    form_body_padding: PropTypes.number,
    form_direction: PropTypes.string,
    form_field_background_color: PropTypes.string,
    form_field_border_color: PropTypes.string,
    form_field_border_radius: PropTypes.number,
    label_orientation: PropTypes.string,
    logo_placement: PropTypes.string,
    logo_width: PropTypes.number,
    theme: PropTypes.string,
  }),
};

export default pdfDesignPropTypes;
