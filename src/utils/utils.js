import { toast } from 'react-toastify';

export const preloadComponent = (component) => (
  component.preload && component.preload()
);

export const alertError = (message) => toast.error(message);

export function generateFontOptions(googleFonts) {
  const googleFontOptions = [];
  for (let i = 0; i < googleFonts.length; i += 1) {
    googleFontOptions.push({
      label: googleFonts[i].family,
      key: googleFonts[i].family,
      value: googleFonts[i].family,
    });
  }
  return googleFontOptions;
}

export default {
  preloadComponent,
  alertError,
  generateFontOptions,
};
