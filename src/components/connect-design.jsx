import { connect } from 'react-redux';
import actions from '../actions';
import DesignTab from './layout/design-tab';
import {
  selectDeepPDFDesign, selectDeepGoogleFonts, selectDeepPdfDefaults,
  selectIsMobile,
} from '../selectors';

const mapStateToProps = (state) => ({
  pdfDesign: selectDeepPDFDesign(state),
  googleFonts: selectDeepGoogleFonts(state),
  loadingFontsError: selectDeepPdfDefaults(state).loadingFontsError,
  loadingFonts: selectDeepPdfDefaults(state).loadingFonts,
  isMobile: selectIsMobile(state),
});

const mapDispatchToProps = (dispatch) => ({
  setDesignOptions(designProp, value, designCategory) {
    dispatch(actions.setDesignOptions(designProp, value, designCategory));
  },
  doSetGoogleFonts() {
    dispatch(actions.doSetGoogleFonts());
  },
});

const ConnectedDesignTab = connect(mapStateToProps, mapDispatchToProps)(DesignTab);

export default ConnectedDesignTab;
