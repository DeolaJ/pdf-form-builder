/* eslint-disable max-params */
import cloneDeep from 'lodash/cloneDeep';
import { createSelector } from 'reselect';

const selectMobile = (state) => state.header.isMobile;
const selectRowInternalId = (state) => state.field.rowInternalId;
const selectIsRow = (state) => state.field.isRow;
const selectControlIndex = (state) => state.field.controlIndex;

const selectDeepPageElements = createSelector(
  (state) => state.undoReducers.present.element.pageElements.elements,
  (elements) => elements,
);

const selectDeepPageElementIds = createSelector(
  (state) => state.undoReducers.present.element.pageElements.elementIds,
  (elementIds) => elementIds,
);

export const selectIsMobile = createSelector(
  [selectMobile],
  (mobile) => mobile,
);

export const selectActiveUndo = createSelector(
  (state) => state.undoReducers.past.length,
  (activeUndo) => activeUndo > 0,
);

export const selectActiveRedo = createSelector(
  (state) => state.undoReducers.future.length,
  (activeRedo) => activeRedo > 0,
);

export const selectDeepPageElementsObject = createSelector(
  (state) => state.undoReducers.present.element.pageElements,
  (pageElements) => pageElements,
);

export const selectDeepActiveControl = createSelector(
  (state) => state.field.activeControl,
  (activeControl) => activeControl,
);

export const selectDeepGoogleFonts = createSelector(
  (state) => state.undoReducers.present.design.pdfDefaults.googleFonts,
  (googleFonts) => googleFonts,
);

export const selectDeepPdfDefaults = createSelector(
  (state) => state.undoReducers.present.design.pdfDefaults,
  (pdfDefaults) => pdfDefaults,
);

export const selectDeepPDFDesign = createSelector(
  (state) => state.undoReducers.present.design.pdfDesign,
  (pdfDesign) => pdfDesign,
);

export const selectUnEditableFields = createSelector(
  [selectDeepPageElements, selectDeepPageElementIds],
  (elements, elementIds) => {
    const fields = elementIds.map((elementId) => (
      elements[elementId]
    ));
    return fields;
  },
);

export const selectEditableFields = createSelector(
  [
    selectDeepActiveControl, selectDeepPageElements,
    selectDeepPageElementIds, selectIsRow, selectControlIndex, selectRowInternalId,
  ],
  (activeControl, elements, elementIds, isRow, controlIndex, rowInternalId) => {
    let fields;
    if (activeControl.type !== 'add_row') {
      if (isRow) {
        fields = elementIds.map((elementId) => {
          if (elementId === rowInternalId) {
            const rowControl = cloneDeep(elements[rowInternalId]);
            rowControl.props.controls[controlIndex] = activeControl;
            return rowControl;
          }
          return elements[elementId];
        });
      } else {
        fields = elementIds.map((elementId) => {
          if (elementId === activeControl.internal_id) {
            return activeControl;
          }
          return elements[elementId];
        });
      }
    } else {
      fields = elementIds.map((elementId) => (
        elements[elementId]
      ));
    }
    return fields;
  },
);

export default {
  selectIsMobile,
  selectActiveUndo,
  selectActiveRedo,
  selectDeepGoogleFonts,
  selectDeepPdfDefaults,
  selectDeepPageElementsObject,
  selectDeepActiveControl,
  selectDeepPDFDesign,
  selectUnEditableFields,
  selectEditableFields,
};
