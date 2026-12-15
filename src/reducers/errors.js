import {
  SET_ERROR_STATE,
} from '../actions/types';

const defaultState = {
  error: null,
  hasError: false,
};

// eslint-disable-next-line max-lines-per-function, complexity
export default function errorsReducers(state = defaultState, action) {
  const { type, payload } = action;

  switch (type) {
    case SET_ERROR_STATE: {
      const { hasError: newErrorOccurred } = payload;
      const { hasError } = state;

      if (hasError !== newErrorOccurred) {
        return {
          ...state,
          hasError: newErrorOccurred,
        };
      }

      return state;
    }

    default: {
      return state;
    }
  }
}
