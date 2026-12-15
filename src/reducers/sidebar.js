import {
  CHANGE_ACTIVE_TAB,
  OPEN_SIDEBAR,
  CLOSE_SIDEBAR,
  CHANGE_ACTIVE_SIDEBAR,
} from '../actions/types';

const defaultState = {
  activeSidebar: '',
};

// eslint-disable-next-line max-lines-per-function, complexity
export default function sidebarReducers(state = defaultState, action) {
  const { type, payload } = action;

  switch (type) {
    case CHANGE_ACTIVE_TAB: {
      return {
        ...state,
        ...payload,
      };
    }

    case CHANGE_ACTIVE_SIDEBAR: {
      return {
        ...state,
        ...payload,
      };
    }

    case OPEN_SIDEBAR: {
      return {
        ...state,
        ...payload,
      };
    }

    case CLOSE_SIDEBAR: {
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
