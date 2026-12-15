/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
import { produce } from 'immer';
import { CHANGE_DESIGN_OPTION, SET_GOOGLE_FONTS } from '../actions/types';
import themes from '../themes';

export const defaultState = {
  pdfDefaults: {
    defaultFont: {
      category: 'sans-serif',
      family: 'Roboto',
      files: {
        100: 'http://fonts.gstatic.com/s/roboto/v20/KFOkCnqEu92Fr1MmgWxPKTM1K9nz.ttf',
        300: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmSU5vAx05IsDqlA.ttf',
        500: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmEU9vAx05IsDqlA.ttf',
        700: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmWUlvAx05IsDqlA.ttf',
        900: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmYUtvAx05IsDqlA.ttf',
        '100italic':
          'http://fonts.gstatic.com/s/roboto/v20/KFOiCnqEu92Fr1Mu51QrIzcXLsnzjYk.ttf',
        '300italic':
          'http://fonts.gstatic.com/s/roboto/v20/KFOjCnqEu92Fr1Mu51TjARc9AMX6lJBP.ttf',
        regular:
          'http://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf',
        italic:
          'http://fonts.gstatic.com/s/roboto/v20/KFOkCnqEu92Fr1Mu52xPKTM1K9nz.ttf',
        '500italic':
          'http://fonts.gstatic.com/s/roboto/v20/KFOjCnqEu92Fr1Mu51S7ABc9AMX6lJBP.ttf',
      },
      kind: 'webfonts#webfont',
      lastModified: '2019-07-24',
      subsets: [
        'cyrillic',
        'cyrillic-ext',
        'greek',
        'greek-ext',
        'latin',
        'latin-ext',
        'vietnamese',
      ],
      variants: [
        '100',
        '100italic',
        '300',
        '300italic',
        'regular',
        'italic',
        '500',
        '500italic',
        '700',
        '700italic',
        '900',
        '900italic',
      ],
      version: 'v20',
    },
    googleFonts: [],
    loadingFonts: true,
    loadingFontsError: '',
  },
  pdfDesign: {
    old: {
      custom_logo_alignment: 'center',
      custom_logo_image: '',
      form_font: {
        category: 'sans-serif',
        family: 'Roboto',
        files: {
          100: 'http://fonts.gstatic.com/s/roboto/v20/KFOkCnqEu92Fr1MmgWxPKTM1K9nz.ttf',
          300: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmSU5vAx05IsDqlA.ttf',
          500: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmEU9vAx05IsDqlA.ttf',
          700: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmWUlvAx05IsDqlA.ttf',
          900: 'http://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmYUtvAx05IsDqlA.ttf',
          '100italic':
            'http://fonts.gstatic.com/s/roboto/v20/KFOiCnqEu92Fr1Mu51QrIzcXLsnzjYk.ttf',
          '300italic':
            'http://fonts.gstatic.com/s/roboto/v20/KFOjCnqEu92Fr1Mu51TjARc9AMX6lJBP.ttf',
          regular:
            'http://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf',
          italic:
            'http://fonts.gstatic.com/s/roboto/v20/KFOkCnqEu92Fr1Mu52xPKTM1K9nz.ttf',
          '500italic':
            'http://fonts.gstatic.com/s/roboto/v20/KFOjCnqEu92Fr1Mu51S7ABc9AMX6lJBP.ttf',
        },
        kind: 'webfonts#webfont',
        lastModified: '2019-07-24',
        subsets: [
          'cyrillic',
          'cyrillic-ext',
          'greek',
          'greek-ext',
          'latin',
          'latin-ext',
          'vietnamese',
        ],
        variants: [
          '100',
          '100italic',
          '300',
          '300italic',
          'regular',
          'italic',
          '500',
          '500italic',
          '700',
          '700italic',
          '900',
          '900italic',
        ],
        version: 'v20',
      },
      form_font_size: 12,
      form_text_color: '#252525',
      form_title_font_size: 22,
      underline_title: true,
    },
    design: {
      custom_form_width: 90,
      header_alignment: 'center',
      header_background_color: '',
      header_color: '',
      header_padding: 15,
      logo_width: 50,
      footer_alignment: 'center',
      footer_background_color: '',
      footer_color: '#5a5f63',
      footer_padding: 15,
      form_background_type: 'fill',
      form_background: '#ffffff',
      form_background_image: '',
      form_body_label_color: '',
      form_body_label_transform: 'default',
      form_body_padding: 10,
      form_direction: 'default',
      form_field_background_color: '#ffffff',
      form_field_border_color: '#D0CEDC',
      form_field_border_radius: 3,
      label_orientation: 'default',
      logo_placement: 'header',
      theme: 'none',
    },
  },
};

// eslint-disable-next-line max-lines-per-function, complexity
export default function designReducers(state = defaultState, action) {
  const { type, payload } = action;

  switch (type) {
    case CHANGE_DESIGN_OPTION: {
      let { pdfDesign } = state;
      const { pdfDefaults: { googleFonts } } = state;
      const { designProp, value, designCategory } = payload;

      pdfDesign = produce(pdfDesign, (draft) => {
        if (designProp === 'form_font') {
          const fontObject = googleFonts.find((font) => font.family === value);
          draft[designCategory][designProp] = fontObject;
          return;
        }

        if (designProp === 'theme') {
          if (value === 'none') {
            draft.old = defaultState.pdfDesign.old;
            draft.design = defaultState.pdfDesign.design;
          } else {
            const themeDesign = themes.find((theme) => theme.value === value);

            draft.old = themeDesign.pdfDesign.old;
            draft.design = themeDesign.pdfDesign.design;
          }
          return;
        }

        draft[designCategory][designProp] = value;
      });

      return {
        ...state,
        pdfDesign,
      };
    }

    case SET_GOOGLE_FONTS: {
      let { pdfDefaults } = state;
      const { loadingFonts, fontError, googleFonts } = payload;

      pdfDefaults = produce(pdfDefaults, (draft) => {
        if (payload.fontError) {
          draft.loadingFonts = loadingFonts;
          draft.loadingFontsError = fontError;
          return;
        }
        draft.googleFonts = googleFonts;
        draft.loadingFonts = loadingFonts;
      });

      return {
        ...state,
        pdfDefaults,
      };
    }

    default: {
      return state;
    }
  }
}
