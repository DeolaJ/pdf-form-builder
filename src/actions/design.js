import { toast } from 'react-toastify';
import {
  CHANGE_DESIGN_OPTION,
  SET_GOOGLE_FONTS,
} from './types';

const designOptions = (payload) => ({
  type: CHANGE_DESIGN_OPTION,
  payload,
});

const setGoogleFonts = (payload) => ({
  type: SET_GOOGLE_FONTS,
  payload,
});

export const setDesignOptions = (designProp, value, designCategory) => (dispatch) => {
  dispatch(designOptions({
    designProp,
    value,
    designCategory: designCategory || 'design',
  }));
  toast.success('Changes Saved', {
    toastId: 'design-changes',
  });
};

// eslint-disable-next-line max-lines-per-function
export const doSetGoogleFonts = () => async (dispatch) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_FONTS_API_KEY;
  if (!apiKey) {
    // Without a key the builder falls back to the fonts bundled in the themes.
    return dispatch(setGoogleFonts({
      loadingFonts: false,
      fontError: 'Set NEXT_PUBLIC_GOOGLE_FONTS_API_KEY to load Google Fonts',
    }));
  }

  return fetch(`https://www.googleapis.com/webfonts/v1/webfonts?sort=popularity&key=${apiKey}`)
    .then((response) => {
      if (!response.ok) throw new Error(`Google Fonts request failed (${response.status})`);
      return response.json();
    })
    .then((response) => {
      const filteredFonts = response.items.slice(0, 100).filter((font) => (
        !font.family.includes('Noto'))
        && (!font.family.includes('PT'))
        && (!font.family.includes('Fira'))
        && (!font.family.includes('Garamond'))
        && (font.family !== 'Pacifico')
        && (font.family !== 'Balsamiq Sans')
        && (font.family !== 'Prompt')
        && (font.family !== 'Playfair Display')
        && (font.family !== 'Inter')
        && (font.family !== 'Mukta')
        && (font.family !== 'Arimo')
        && (font.family !== 'Lobster')
        && (font.family !== 'Teko')
        && (font.family !== 'Zilla Slab')
        && (font.family !== 'Kanit')
        && (font.family !== 'Rajdhani')
        && (font.family !== 'Caveat')
        && (font.family !== 'Play')
        && (font.family !== 'Hind')
        && (font.family !== 'Hind Siliguri'));
      dispatch(setGoogleFonts({
        loadingFonts: false,
        googleFonts: filteredFonts,
      }));
    })
    .catch((error) => {
      dispatch(setGoogleFonts({
        loadingFonts: false,
        fontError: error.message,
      }));
      // eslint-disable-next-line no-console
      console.warn(error);
    });
};

export default {
  setDesignOptions,
  doSetGoogleFonts,
};
