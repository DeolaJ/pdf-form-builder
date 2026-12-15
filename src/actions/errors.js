import {
  SET_ERROR_STATE,
} from './types';

const errorState = (payload) => ({
  type: SET_ERROR_STATE,
  payload,
});

export const setErrorState = (status) => (dispatch) => {
  dispatch(errorState({
    hasError: status,
  }));
};

export default {
  setErrorState,
};
