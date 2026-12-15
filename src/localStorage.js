/* eslint-disable max-lines-per-function */
export const loadInfo = () => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const serializedState = localStorage.getItem('pdf');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

export const saveInfo = (state) => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const serializedState = JSON.stringify({
      header: state.header,
      sidebar: state.sidebar,
      field: {
        ...state.field,
        controlClicked: '',
      },
      undoReducers: {
        future: [],
        past: [],
        present: {
          element: state.undoReducers.present.element,
          design: {
            pdfDefaults: {
              googleFonts: [],
              loadingFonts: true,
              loadingFontsError: '',
            },
            pdfDesign: state.undoReducers.present.design.pdfDesign,
          },
        },
      },
    });
    return localStorage.setItem('pdf', serializedState);
  } catch (err) {
    return undefined;
  }
};

export const storageAvailable = () => {
  let storage;
  try {
    storage = window.localStorage;
    const x = '__storage_test__';
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return e instanceof DOMException && (
      // everything except Firefox
      e.code === 22
      // Firefox
      || e.code === 1014
      // test name field too, because code might not be present
      // everything except Firefox
      || e.name === 'QuotaExceededError'
      // Firefox
      || e.name === 'NS_ERROR_DOM_QUOTA_REACHED')
      // acknowledge QuotaExceededError only if there's something already stored
      && (storage && storage.length !== 0);
  }
};
