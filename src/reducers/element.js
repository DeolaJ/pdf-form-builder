/* eslint-disable no-param-reassign */
/* eslint-disable max-lines */
import { produce } from 'immer';
import {
  SET_PAGE_INFO,
  UPDATE_PAGE_ELEMENT_FIELD,
  PROCESS_NEW_CONTROL,
  PROCESS_NEW_ROW_CONTROL,
  REORDER_PAGE_ELEMENTS,
  REORDER_FIELD_TO_ROW,
  REORDER_ROW,
  MOVE_TO_ROW,
  REORDER_ROW_TO_FIELD,
  DUPLICATE_ELEMENT,
  DELETE_ELEMENT,
  DELETE_ROW_ELEMENT,
  PROCESS_TEMP_ROW_CONTROL,
} from '../actions/types';

export const defaultState = {
  pageElements: {
    elements: {},
    elementIds: [],
    identifiers: {},
  },
  pageInfo: {
    pdfName: '',
  },
  resetFinalPDF: '10',
};

// eslint-disable-next-line max-lines-per-function, complexity
export default function elementReducers(state = defaultState, action) {
  const { type, payload } = action;

  switch (type) {
    case SET_PAGE_INFO: {
      const pageInfo = { ...state.pageInfo };
      const { info, value } = payload;
      pageInfo[info] = value;
      return {
        ...state,
        pageInfo,
      };
    }

    case REORDER_PAGE_ELEMENTS: {
      let { pageElements } = state;
      const { destination, source, draggableId } = payload.result;
      const { resetFinalPDF } = payload;

      pageElements = produce(pageElements, (draft) => {
        const { elementIds } = draft;
        elementIds.splice(source.index, 1);
        elementIds.splice(destination.index, 0, draggableId);
      });

      return {
        ...state,
        pageElements,
        resetFinalPDF,
      };
    }

    case DUPLICATE_ELEMENT: {
      const { control, index } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const internalId = control.internal_id;
        const { identifiers, elementIds, elements } = draft;
        identifiers[internalId] = true;

        elements[internalId] = control;
        elementIds.splice(+index + 1, 0, internalId);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case DELETE_ELEMENT: {
      const { control } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elements } = draft;
        delete elements[control.internal_id];
        draft.elementIds = draft.elementIds.filter((elementId) => (
          elementId !== control.internal_id
        ));
      });

      return {
        ...state,
        pageElements,
      };
    }

    case DELETE_ROW_ELEMENT: {
      const { rowInternalId, controlIndex } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elements } = draft;
        elements[rowInternalId].props.controls.splice(controlIndex, 1);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case PROCESS_NEW_CONTROL: {
      const { control, result, clicked } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elementIds, identifiers, elements } = draft;
        const internalId = control.internal_id;
        identifiers[internalId] = true;

        if (clicked) {
          // Set at bottom
          elements[internalId] = control;
          elementIds.splice(elementIds.length, 0, internalId);
        } else {
          const { destination } = result;
          // Set at desired index
          elements[internalId] = control;
          elementIds.splice(destination.index, 0, internalId);
        }
      });

      return {
        ...state,
        pageElements,
      };
    }

    case PROCESS_NEW_ROW_CONTROL: {
      const { control, result, rowInternalId } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elements, identifiers } = draft;
        const internalId = control.internal_id;
        identifiers[internalId] = true;

        const { destination } = result;
        // Set at desired index
        elements[rowInternalId].props.controls.splice(destination.index, 0, control);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case REORDER_FIELD_TO_ROW: {
      const { control, result, rowInternalId } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elements } = draft;
        const { destination } = result;

        // Set at desired index
        delete elements[control.internal_id];
        draft.elementIds = draft.elementIds.filter((elementId) => (
          elementId !== control.internal_id
        ));
        elements[rowInternalId].props.controls.splice(destination.index, 0, control);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case REORDER_ROW: {
      let { pageElements } = state;
      const { control, result, rowInternalId } = payload;
      const { destination, source } = result;

      pageElements = produce(pageElements, (draft) => {
        const { elements } = draft;
        elements[rowInternalId].props.controls.splice(source.index, 1);
        elements[rowInternalId].props.controls.splice(destination.index, 0, control);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case MOVE_TO_ROW: {
      const {
        control, result, rowInternalId, rowInternalIdSource,
      } = payload;
      const { destination, source } = result;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elements } = draft;

        elements[rowInternalIdSource].props.controls.splice(source.index, 1);
        elements[rowInternalId].props.controls.splice(destination.index, 0, control);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case REORDER_ROW_TO_FIELD: {
      const { control, result, rowInternalId } = payload;
      let { pageElements } = state;

      const { destination, source } = result;

      pageElements = produce(pageElements, (draft) => {
        const { elements, elementIds } = draft;

        // Set at desired index
        elements[control.internal_id] = control;
        elementIds.splice(destination.index, 0, control.internal_id);
        elements[rowInternalId].props.controls.splice(source.index, 1);
      });

      return {
        ...state,
        pageElements,
      };
    }

    case UPDATE_PAGE_ELEMENT_FIELD: {
      const {
        control, rowInternalId, isRow, controlIndex,
      } = payload;
      let { pageElements } = state;

      pageElements = produce(pageElements, (draft) => {
        const { elements } = draft;
        if (isRow) {
          elements[rowInternalId].props.controls[controlIndex] = control;
        } else {
          elements[control.internal_id] = control;
        }
      });

      return {
        ...state,
        pageElements,
      };
    }

    case PROCESS_TEMP_ROW_CONTROL: {
      const { control, rowInternalId } = payload;
      let { pageElements } = state;
      const internalId = control.internal_id;

      pageElements = produce(pageElements, (draft) => {
        const { identifiers, elements } = draft;

        identifiers[internalId] = true;
        const rowLength = elements[rowInternalId].props.controls.length;

        // Set at last index
        elements[rowInternalId].props.controls.splice(rowLength, 0, control);
      });

      return {
        ...state,
        pageElements,
      };
    }

    default: {
      return state;
    }
  }
}
