import { toast } from 'react-toastify';
import cloneDeep from 'lodash/cloneDeep';
import { createControlForType } from '../lib/element-lib';
import {
  SET_PAGE_INFO,
  UPDATE_PAGE_ELEMENT_FIELD,
  PROCESS_NEW_CONTROL,
  PROCESS_NEW_ROW_CONTROL,
  REORDER_PAGE_ELEMENTS,
  DUPLICATE_ELEMENT,
  DELETE_ELEMENT,
  DELETE_ROW_ELEMENT,
  REORDER_FIELD_TO_ROW,
  REORDER_ROW,
  MOVE_TO_ROW,
  REORDER_ROW_TO_FIELD,
  PROCESS_TEMP_ROW_CONTROL,
} from './types';
import {
  scrollToField,
  doResetFieldList,
} from './field';
import {
  setActiveSidebar,
} from './sidebar';

const setPageInfo = (payload) => ({
  type: SET_PAGE_INFO,
  payload,
});

const processNewControl = (payload) => ({
  type: PROCESS_NEW_CONTROL,
  payload,
});

const processNewRowControl = (payload) => ({
  type: PROCESS_NEW_ROW_CONTROL,
  payload,
});

const reorderPageElements = (payload) => ({
  type: REORDER_PAGE_ELEMENTS,
  payload,
});

const deleteElement = (payload) => ({
  type: DELETE_ELEMENT,
  payload,
});

const deleteRowElement = (payload) => ({
  type: DELETE_ROW_ELEMENT,
  payload,
});

const duplicateElement = (payload) => ({
  type: DUPLICATE_ELEMENT,
  payload,
});

const updatePageElementField = (payload) => ({
  type: UPDATE_PAGE_ELEMENT_FIELD,
  payload,
});

const reorderFieldToRow = (payload) => ({
  type: REORDER_FIELD_TO_ROW,
  payload,
});

const reorderRow = (payload) => ({
  type: REORDER_ROW,
  payload,
});

const moveToRow = (payload) => ({
  type: MOVE_TO_ROW,
  payload,
});

const reorderRowToField = (payload) => ({
  type: REORDER_ROW_TO_FIELD,
  payload,
});

const processNewRowControlTemp = (payload) => ({
  type: PROCESS_TEMP_ROW_CONTROL,
  payload,
});

export const doSetPageInfo = (info, value) => (dispatch) => (
  dispatch(setPageInfo({
    info,
    value,
  }))
);

const doCreateIdentifier = async (identifiers) => {
  let candidateId = Date.now();
  if (Object.keys(identifiers).length > 0) {
    while (
      candidateId.toString() in identifiers) {
      candidateId += 1;
    }
  }
  candidateId = candidateId.toString();
  return candidateId;
};

// Remember to add the option for rows and tables
const doAssignControlIdentifiers = async (control, identifiers) => {
  const internalId = await doCreateIdentifier(identifiers);
  const newControl = cloneDeep(control);
  newControl.internal_id = internalId;
  newControl.display_id = internalId;
  if (newControl.type === 'table_field') {
    // Create table props for column types
    const tableProps = [];
    for (let i = 0; i < control.props.column_types.length; i += 1) {
      const tableControl = createControlForType(control.props.column_types[i]);
      tableProps.push(tableControl.props);
    }
    newControl.table_props = tableProps;
  }
  return newControl;
};

export const doReorderPageElements = (result) => (dispatch) => {
  const newKey = Math.random() * 10;
  dispatch(reorderPageElements({
    result,
    resetFinalPDF: newKey.toFixed(4),
  }));
};

export const doDuplicateElement = (control, identifiers, index) => async (dispatch) => {
  let newControl = cloneDeep(control);
  newControl = await doAssignControlIdentifiers(newControl, identifiers);
  dispatch(duplicateElement({
    control: newControl,
    index,
  }));
  toast.success('Field Duplicated');
};

export const doDeleteElement = (control) => (dispatch) => {
  dispatch(deleteElement({
    control,
  }));
  dispatch(setActiveSidebar(''));
  toast.success('Field Deleted');
};

export const doDeleteRowElement = (rowInternalId, controlIndex) => (dispatch) => {
  dispatch(deleteRowElement({
    rowInternalId,
    controlIndex,
  }));
  dispatch(setActiveSidebar(''));
  toast.success('Row Field Deleted');
};

export const doProcessNewControl = (
  control, identifiers, result, clicked, quickadd,
) => async (dispatch) => {
  let newControl = {};
  if (!control.internal_id) {
    newControl = await doAssignControlIdentifiers(control, identifiers);
    dispatch(processNewControl({
      control: newControl,
      result,
      clicked,
    }));
    // To reset the droppable for new row wrapper fields
    if (control.type === 'add_row') {
      dispatch(doResetFieldList());
    }
    if (clicked && !quickadd && (control.type !== 'add_row')) {
      const newKey = Math.random() * 10;
      dispatch(scrollToField(newKey.toFixed(4)));
    }
    toast.success('Field Added');
  }
  return undefined;
};

export const doProcessNewRowControl = (
  control, identifiers, result, rowInternalId,
) => async (dispatch) => {
  let newControl = {};
  if (!control.internal_id) {
    newControl = await doAssignControlIdentifiers(control, identifiers);
    dispatch(processNewRowControl({
      control: newControl,
      result,
      rowInternalId,
    }));
    toast.success('Row Field Added');
  }
  return undefined;
};

export const doUpdatePageElementField = (control, rowInternalId, controlIndex) => (dispatch) => {
  dispatch(setActiveSidebar(''));
  setTimeout(() => (
    dispatch(updatePageElementField({
      control,
      isRow: rowInternalId !== '',
      rowInternalId: rowInternalId || '',
      controlIndex: rowInternalId ? controlIndex : -1,
    }))
  ), 700);
  toast.success('Field Updated');
};

export const doReorderFieldToRow = (control, result, rowInternalId) => (dispatch) => {
  dispatch(reorderFieldToRow({
    control,
    result,
    rowInternalId,
  }));
};

export const doReorderRow = (control, result, rowInternalId) => (dispatch) => {
  dispatch(reorderRow({
    control,
    result,
    rowInternalId,
  }));
};

export const doMoveToRow = (control, result, rowInternalId, rowInternalIdSource) => (dispatch) => {
  dispatch(moveToRow({
    control,
    result,
    rowInternalId,
    rowInternalIdSource,
  }));
};

export const doReorderRowToField = (control, result, rowInternalId) => (dispatch) => {
  dispatch(reorderRowToField({
    control,
    result,
    rowInternalId,
  }));
};

export const doProcessNewRowControlTemp = (
  value, rowInternalId, identifiers,
) => async (dispatch) => {
  // Adds a row field from the Field Sidebar (Undoable)
  let newControl = await createControlForType(value);
  newControl = await doAssignControlIdentifiers(newControl, identifiers);
  dispatch(processNewRowControlTemp({
    control: newControl,
    rowInternalId,
  }));
  toast.success('Row Field Added');
};

export default {
  doSetPageInfo,
  doDuplicateElement,
  doDeleteElement,
  doDeleteRowElement,
  doProcessNewControl,
  doProcessNewRowControl,
  doReorderPageElements,
  doUpdatePageElementField,
  doReorderFieldToRow,
  doReorderRow,
  doMoveToRow,
  doReorderRowToField,
  doProcessNewRowControlTemp,
};
