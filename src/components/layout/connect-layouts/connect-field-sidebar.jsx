import { connect } from 'react-redux';
import { selectDeepActiveControl } from '../../../selectors';
import actions from '../../../actions';
import FieldSidebar from '../field-sidebar';

const mapStateToProps = (state) => ({
  ctrl: selectDeepActiveControl(state),
  rowInternalId: state.field.rowInternalId,
  controlIndex: state.field.controlIndex,
});

const mapDispatchToProps = (dispatch) => ({
  doEditActiveControl(controlProp, controlValue, index, isTableProp, tablePropIndex) {
    dispatch(actions.doEditActiveControl(
      controlProp, controlValue, index, isTableProp, tablePropIndex,
    ));
  },
  doUpdatePageElementField(control, rowInternalId, controlIndex) {
    dispatch(actions.doUpdatePageElementField(control, rowInternalId, controlIndex));
  },
  doResetFieldEdit() {
    dispatch(actions.doResetFieldEdit());
  },
});

const ConnectedFieldSidebar = connect(mapStateToProps, mapDispatchToProps)(FieldSidebar);

export default ConnectedFieldSidebar;
