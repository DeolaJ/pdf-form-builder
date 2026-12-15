/* eslint-disable max-lines-per-function */
import { connect } from 'react-redux';
import actions from '../actions';
import PDFView from './layout/pdf-view';
import { selectDeepPageElementsObject, selectIsMobile } from '../selectors';

const mapStateToProps = (state) => ({
  activeSidebar: state.sidebar.activeSidebar,
  previewState: state.header.previewState,
  isMobile: selectIsMobile(state),
  pageElements: selectDeepPageElementsObject(state),
});

const mapDispatchToProps = (dispatch) => ({
  setPreviewState(status) {
    dispatch(actions.setPreviewState(status));
  },
  setActiveSidebar(sidebar) {
    dispatch(actions.setActiveSidebar(sidebar));
  },
  doReorderPageElements(result) {
    dispatch(actions.doReorderPageElements(result));
  },
  doDuplicateElement(control, identifiers, index) {
    dispatch(actions.doDuplicateElement(control, identifiers, index));
  },
  doDeleteElement(control) {
    dispatch(actions.doDeleteElement(control));
  },
  doProcessNewControl(control, identifiers, result, clicked, quickadd) {
    dispatch(actions.doProcessNewControl(control, identifiers, result, clicked, quickadd));
  },
  doSetActiveControl(control, rowInternalId, controlIndex, parentType) {
    dispatch(actions.doSetActiveControl(control, rowInternalId, controlIndex, parentType));
  },
  doProcessNewRowControl(control, identifiers, result, rowInternalId) {
    dispatch(actions.doProcessNewRowControl(control, identifiers, result, rowInternalId));
  },
  doReorderFieldToRow(control, result, rowInternalId) {
    dispatch(actions.doReorderFieldToRow(control, result, rowInternalId));
  },
  doReorderRowToField(control, result, rowInternalId) {
    dispatch(actions.doReorderRowToField(control, result, rowInternalId));
  },
  doReorderRow(control, result, rowInternalId) {
    dispatch(actions.doReorderRow(control, result, rowInternalId));
  },
  doMoveToRow(control, result, rowInternalId, rowInternalIdSource) {
    dispatch(actions.doMoveToRow(control, result, rowInternalId, rowInternalIdSource));
  },
});

const ConnectedPDFView = connect(mapStateToProps, mapDispatchToProps)(PDFView);

export default ConnectedPDFView;
