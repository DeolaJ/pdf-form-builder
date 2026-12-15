import {
  setPreviewState, setMobileState, undoProgress,
  redoProgress, doRestartPDFEdit,
} from './header';
import {
  doSetActiveControl, doEditActiveControl,
  doCancelFieldEdit, doResetFieldEdit, doResetFieldList,
} from './field';
import { setDesignOptions, doSetGoogleFonts } from './design';
import {
  doSetPageInfo, doDuplicateElement, doDeleteElement,
  doDeleteRowElement, doProcessNewControl, doProcessNewRowControl,
  doReorderPageElements, doUpdatePageElementField, doReorderFieldToRow,
  doReorderRow, doMoveToRow, doReorderRowToField, doProcessNewRowControlTemp,
} from './element';
import { setActiveSidebar } from './sidebar';
import { setErrorState } from './errors';

export default {
  setActiveSidebar,
  setPreviewState,
  setMobileState,
  setDesignOptions,
  undoProgress,
  redoProgress,
  doProcessNewControl,
  doReorderPageElements,
  doDuplicateElement,
  doDeleteElement,
  doUpdatePageElementField,
  doSetActiveControl,
  doEditActiveControl,
  doCancelFieldEdit,
  doResetFieldEdit,
  doProcessNewRowControl,
  doReorderFieldToRow,
  doReorderRow,
  doMoveToRow,
  doReorderRowToField,
  doDeleteRowElement,
  doSetPageInfo,
  doSetGoogleFonts,
  doResetFieldList,
  doRestartPDFEdit,
  doProcessNewRowControlTemp,
  setErrorState,
};
