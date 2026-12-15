import {
  SET_ACTIVE_CONTROL,
  EDIT_ACTIVE_CONTROL,
  CANCEL_FIELD_EDIT,
  RESET_FIELD_EDIT,
  RESET_FIELD_LIST,
  SCROLL_TO_FIELD,
} from './types';

const setActiveControl = (payload) => ({
  type: SET_ACTIVE_CONTROL,
  payload,
});

const editActiveControl = (payload) => ({
  type: EDIT_ACTIVE_CONTROL,
  payload,
});

const cancelFieldEdit = (payload) => ({
  type: CANCEL_FIELD_EDIT,
  payload,
});

const resetFieldEdit = (payload) => ({
  type: RESET_FIELD_EDIT,
  payload,
});

const resetFieldList = (payload) => ({
  type: RESET_FIELD_LIST,
  payload,
});

export const scrollToField = (payload) => ({
  type: SCROLL_TO_FIELD,
  payload,
});

export const doSetActiveControl = (
  control, rowInternalId, controlIndex, parentType,
) => (dispatch) => {
  if (parentType === 'row') {
    dispatch(setActiveControl({
      control,
      rowInternalId,
      isRow: true,
      controlIndex,
    }));
  }
  if (parentType === 'table') {
    dispatch(setActiveControl({
      control,
      isTable: true,
    }));
  }
  if (!parentType) {
    dispatch(setActiveControl({
      control,
    }));
  }
};

export const doEditActiveControl = (
  controlProp, value, index, isTableProp, tablePropIndex,
) => (dispatch) => {
  dispatch(editActiveControl({
    controlProp,
    value,
    index,
    isTableProp,
    tablePropIndex,
  }));
};

export const doCancelFieldEdit = () => async (dispatch) => {
  dispatch(cancelFieldEdit());
};

export const doResetFieldEdit = () => async (dispatch) => (
  dispatch(resetFieldEdit())
);

export const doResetFieldList = () => async (dispatch) => {
  const newKey = Math.random() * 10;
  dispatch(resetFieldList({
    newFieldsKey: newKey.toFixed(4),
  }));
};

export default {
  scrollToField,
  doSetActiveControl,
  doEditActiveControl,
  doCancelFieldEdit,
  doResetFieldEdit,
  doResetFieldList,
};
