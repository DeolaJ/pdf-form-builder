/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import OptionRow from '../partials/design-options/option-row';
import DropdownOption from '../partials/design-options/dropdown';
import RangeSlider from '../partials/design-options/slider';
import DesignField from '../partials/design-options/design-field';
import Uploader from '../partials/design-options/uploader';
import ColorPicker from '../partials/design-options/color-picker';
import Toggle from '../partials/design-options/toggle';
import { defaultFont } from '../../lib/pdf-field-constants';
import pdfDesignPropTypes from '../partials/prop-types/design-proptypes';
import themes from '../../themes';
import { generateFontOptions } from '../../utils/utils';

const DesignSectionHeader = styled.h3`
  background: #F8F8F8;
  margin: 0;
  font-weight: 500;
  font-size: 1rem;
  padding: .5rem 2.25rem;
  width: calc(100% + 4.5rem);
  margin-left: -2.25rem;
  text-transform: uppercase;
  line-height: 20px;
  color: #252525;
  margin-bottom: 1.125rem;
`;

const DesignSettings = ({
  pdfDesign, setDesignOptions, googleFonts, loadingFonts,
  loadingFontsError,
}) => {
  const labelOrientationOptions = [
    { label: 'Default', value: 'default' },
    { label: 'Side', value: 'side-by-side' },
  ];
  const alignmentOptions = [
    { label: 'Left', value: 'left', iconName: 'align left icon' },
    { label: 'Center', value: 'center', iconName: 'align center icon' },
    { label: 'Right', value: 'right', iconName: 'align right icon' },
  ];
  const labelTransformOptions = [
    { label: 'Aa', value: 'default' },
    { label: 'AA', value: 'uppercase' },
  ];
  const logoPlacementOptions = [
    { label: 'Header', value: 'header' },
    { label: 'Footer', value: 'footer' },
  ];

  return (
    <>
      {/* Themes */}
      <DesignSectionHeader>
        Themes
      </DesignSectionHeader>

      {/* PDF Form Themes */}
      <DesignField
        label="Select Theme"
        designProp="theme"
        setOption={setDesignOptions}
        designValue={pdfDesign.design.theme}
        options={themes}
        DesignComponent={DropdownOption}
      />

      {/* Layouts */}
      <DesignSectionHeader>
        Layout
      </DesignSectionHeader>

      {/* Custom Form Width */}
      <DesignField
        label="Form Width"
        unit="%"
        designProp="custom_form_width"
        setOption={setDesignOptions}
        designValue={pdfDesign.design.custom_form_width}
        DesignComponent={RangeSlider}
        max={100}
        min={35}
        step={5}
      />

      {/* Label Orientation */}
      <DesignField
        label="Text Orientation"
        designProp="label_orientation"
        setOption={setDesignOptions}
        DesignComponent={OptionRow}
        designValue={pdfDesign.design.label_orientation}
        options={labelOrientationOptions}
      />

      {/* Background Colour */}
      <DesignField
        label="Background Colour"
        designProp="form_background"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        designValue={pdfDesign.design.form_background}
      />

      <DesignSectionHeader>
        Logo
      </DesignSectionHeader>
      {/* Custom Logo Image */}
      <DesignField
        label="Upload Logo"
        designProp="custom_logo_image"
        setOption={setDesignOptions}
        DesignComponent={Uploader}
        old
        designValue={pdfDesign.old.custom_logo_image}
      />

      {/* Custom Logo Alignment */}
      <DesignField
        label="Logo Alignment"
        designProp="custom_logo_alignment"
        setOption={setDesignOptions}
        DesignComponent={OptionRow}
        old
        designValue={pdfDesign.old.custom_logo_alignment}
        options={alignmentOptions}
      />

      {/* Logo Placement */}
      <DesignField
        label="Logo Placement"
        designProp="logo_placement"
        setOption={setDesignOptions}
        DesignComponent={OptionRow}
        designValue={pdfDesign.design.logo_placement}
        options={logoPlacementOptions}
      />

      {/* Logo Width */}
      <DesignField
        label="Logo Size"
        unit="px"
        designProp="logo_width"
        setOption={setDesignOptions}
        DesignComponent={RangeSlider}
        min={30}
        step={10}
        max={150}
        designValue={pdfDesign.design.logo_width}
      />

      {/* Typography */}
      <DesignSectionHeader>
        Typography
      </DesignSectionHeader>

      {/* PDF Font */}
      {
        loadingFontsError ? (
          <p style={{ fontSize: '.75rem', color: '#636363' }}>{loadingFontsError}</p>
        ) : (
          <DesignField
            label="Select Google Font"
            designProp="form_font"
            setOption={setDesignOptions}
            DesignComponent={DropdownOption}
            old
            designValue={pdfDesign.old.form_font.family}
            options={!loadingFonts ? generateFontOptions(googleFonts) : []}
            defaultValue={defaultFont.family}
          />
        )
      }

      {/* Text Colour */}
      <DesignField
        label="Form Text colour"
        designProp="form_text_color"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        old
        designValue={pdfDesign.old.form_text_color}
      />

      {/* Form font size */}
      <DesignField
        label="Form Font Size"
        unit="px"
        designProp="form_font_size"
        setOption={setDesignOptions}
        old
        designValue={pdfDesign.old.form_font_size}
        DesignComponent={RangeSlider}
        min={8}
        step={1}
        max={22}
      />

      {/* Header */}
      {/* Form title font size */}
      <DesignField
        label="Form Title Size"
        unit="px"
        designProp="form_title_font_size"
        setOption={setDesignOptions}
        old
        designValue={pdfDesign.old.form_title_font_size}
        DesignComponent={RangeSlider}
        min={14}
        step={2}
        max={28}
      />

      {/* Underline Title */}
      <DesignField
        label="Underline Form Title"
        designProp="underline_title"
        setOption={setDesignOptions}
        old
        designValue={pdfDesign.old.underline_title}
        DesignComponent={Toggle}
      />

      {/* Header background */}
      <DesignField
        label="Header Background Colour"
        designProp="header_background_color"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        designValue={pdfDesign.design.header_background_color}
      />

      {/* Header padding */}
      <DesignField
        label="Header Padding"
        unit="px"
        designProp="header_padding"
        setOption={setDesignOptions}
        designValue={pdfDesign.design.header_padding}
        DesignComponent={RangeSlider}
      />

      {/* Header alignment */}
      <DesignField
        label="Header Alignment"
        designProp="header_alignment"
        setOption={setDesignOptions}
        DesignComponent={OptionRow}
        designValue={pdfDesign.design.header_alignment}
        options={alignmentOptions}
      />

      {/* Header color */}
      <DesignField
        label="Header Colour"
        designProp="header_color"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        designValue={pdfDesign.design.header_color}
      />

      {/* Form Body */}
      <DesignSectionHeader>
        Body
      </DesignSectionHeader>
      {/* Form body padding */}
      <DesignField
        label="Body Padding"
        unit="px"
        designProp="form_body_padding"
        setOption={setDesignOptions}
        designValue={pdfDesign.design.form_body_padding}
        DesignComponent={RangeSlider}
      />

      {/* Label colour */}
      <DesignField
        label="Label Colour"
        designProp="form_body_label_color"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        designValue={pdfDesign.design.form_body_label_color}
      />

      {/* Label Transform */}
      <DesignField
        label="Label Case"
        designProp="form_body_label_transform"
        setOption={setDesignOptions}
        DesignComponent={OptionRow}
        designValue={pdfDesign.design.form_body_label_transform}
        options={labelTransformOptions}
      />

      {/* Text Fields */}
      {/* Field background color */}
      <DesignField
        label="Field Background Colour"
        designProp="form_field_background_color"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        designValue={pdfDesign.design.form_field_background_color}
      />

      {/* Field border colour */}
      <DesignField
        label="Field Border Colour"
        designProp="form_field_border_color"
        setOption={setDesignOptions}
        DesignComponent={ColorPicker}
        designValue={pdfDesign.design.form_field_border_color}
      />

      {/* Field border radius */}
      <DesignField
        label="Field Border Radius"
        unit="px"
        designProp="form_field_border_radius"
        setOption={setDesignOptions}
        designValue={pdfDesign.design.form_field_border_radius}
        DesignComponent={RangeSlider}
      />
    </>
  );
};

DesignSettings.propTypes = {
  pdfDesign: PropTypes.shape(pdfDesignPropTypes).isRequired,
  setDesignOptions: PropTypes.func.isRequired,
  googleFonts: PropTypes.arrayOf(PropTypes.object).isRequired,
  loadingFonts: PropTypes.bool.isRequired,
  loadingFontsError: PropTypes.string.isRequired,
};

export default DesignSettings;
