import {
  CHANGE_ACTIVE_SIDEBAR,
} from './types';
import {
  doCancelFieldEdit,
} from './field';

const activeSidebar = (payload) => ({
  type: CHANGE_ACTIVE_SIDEBAR,
  payload,
});

export const setActiveSidebar = (sidebar) => (dispatch) => {
  if (sidebar !== 'field') {
    // If the field sidebar is closed or any other sidebar is opened or closed, clean up the edit
    setTimeout(() => dispatch(doCancelFieldEdit()), 800);
  }
  dispatch(activeSidebar({
    activeSidebar: sidebar,
  }));
};

export default {
  setActiveSidebar,
};
