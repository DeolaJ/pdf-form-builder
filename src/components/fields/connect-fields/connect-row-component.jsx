/* eslint-disable max-lines-per-function */
import { connect } from 'react-redux';
import actions from '../../../actions';
import RowComponent from '../row-component';

const mapStateToProps = (state) => ({
  activeSidebar: state.sidebar.activeSidebar,
});

const mapDispatchToProps = (dispatch) => ({
  setActiveSidebar(sidebar) {
    dispatch(actions.setActiveSidebar(sidebar));
  },
  doSetActiveControl(control, rowInternalId, controlIndex, parentType) {
    dispatch(actions.doSetActiveControl(control, rowInternalId, controlIndex, parentType));
  },
  doDeleteRowElement(rowInternalId, controlIndex) {
    dispatch(actions.doDeleteRowElement(rowInternalId, controlIndex));
  },
});

const ConnectedRowComponent = connect(mapStateToProps, mapDispatchToProps)(RowComponent);

export default ConnectedRowComponent;
