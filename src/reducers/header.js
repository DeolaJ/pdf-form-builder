import {
  REDO_PROGRESS,
  UNDO_PROGRESS,
  CHANGE_PREVIEW_STATE,
  IS_MOBILE,
} from '../actions/types';

const defaultState = {
  previewState: false,
  isMobile: false,
};

// eslint-disable-next-line max-lines-per-function, complexity
export default function headerReducers(state = defaultState, action) {
  const { type, payload } = action;

  switch (type) {
    case REDO_PROGRESS: {
      return {
        ...state,
        ...payload,
      };
    }

    case UNDO_PROGRESS: {
      return {
        ...state,
        ...payload,
      };
    }

    case CHANGE_PREVIEW_STATE: {
      return {
        ...state,
        ...payload,
      };
    }

    case IS_MOBILE: {
      return {
        ...state,
        ...payload,
      };
    }

    default: {
      return state;
    }
  }
}
