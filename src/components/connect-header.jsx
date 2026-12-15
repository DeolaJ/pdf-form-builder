import { connect } from 'react-redux';
import actions from '../actions';
import Header from './layout/sticky-header';
import {
  selectUnEditableFields, selectDeepPDFDesign, selectActiveUndo,
  selectActiveRedo, selectIsMobile,
} from '../selectors';

const mapStateToProps = (state) => ({
  isMobile: selectIsMobile(state),
  activeUndo: selectActiveUndo(state),
  activeRedo: selectActiveRedo(state),
  elements: selectUnEditableFields(state),
  pdfName: state.undoReducers.present.element.pageInfo.pdfName,
  pdfDesign: selectDeepPDFDesign(state),
  resetFinalPDF: state.undoReducers.present.element.resetFinalPDF,
});

const mapDispatchToProps = (dispatch) => ({
  setMobileState() {
    dispatch(actions.setMobileState());
  },
  undoProgress() {
    dispatch(actions.undoProgress());
  },
  redoProgress() {
    dispatch(actions.redoProgress());
  },
  doRestartPDFEdit() {
    dispatch(actions.doRestartPDFEdit());
  },
});

const ConnectedHeader = connect(mapStateToProps, mapDispatchToProps)(Header);

export default ConnectedHeader;
