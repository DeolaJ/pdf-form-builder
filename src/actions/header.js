import {
  REDO_PROGRESS,
  UNDO_PROGRESS,
  CHANGE_PREVIEW_STATE,
  IS_MOBILE,
  RESTART_PROGRESS,
} from './types';
import { setActiveSidebar } from './sidebar';
import { setErrorState } from './errors';

const previewState = (payload) => ({
  type: CHANGE_PREVIEW_STATE,
  payload,
});

const undo = (payload) => ({
  type: UNDO_PROGRESS,
  payload,
});

const redo = (payload) => ({
  type: REDO_PROGRESS,
  payload,
});

const isMobile = (payload) => ({
  type: IS_MOBILE,
  payload,
});

const restartProgress = (payload) => ({
  type: RESTART_PROGRESS,
  payload,
});

export const setPreviewState = (status) => (dispatch) => {
  dispatch(previewState({
    previewState: status,
  }));
};

export const setMobileState = () => (dispatch) => {
  const mobile = document.body.clientWidth;
  return dispatch(isMobile({
    isMobile: mobile < 768,
  }));
};

export const undoProgress = () => (dispatch) => {
  dispatch(undo());
  dispatch(setErrorState(false));
};

export const redoProgress = () => (dispatch) => (
  dispatch(redo())
);

export const doRestartPDFEdit = () => (dispatch) => {
  dispatch(restartProgress());
  dispatch(setActiveSidebar(''));
  dispatch(setPreviewState(false));
  dispatch(setErrorState(false));
};

export default {
  setPreviewState,
  setMobileState,
  undoProgress,
  redoProgress,
  doRestartPDFEdit,
};
