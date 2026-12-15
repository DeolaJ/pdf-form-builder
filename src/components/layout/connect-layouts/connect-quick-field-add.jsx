import { connect } from 'react-redux';
import QuickFieldAdd from '../quick-field-add';
import actions from '../../../actions';
import { selectDeepPageElementsObject } from '../../../selectors';

const mapStateToProps = (state) => ({
  identifiers: selectDeepPageElementsObject(state).identifiers,
});

const mapDispatchToProps = (dispatch) => ({
  doProcessNewControl(control, identifiers, result, clicked, quickadd) {
    dispatch(actions.doProcessNewControl(control, identifiers, result, clicked, quickadd));
  },
});

const ConnectedQuickFieldAdd = connect(mapStateToProps, mapDispatchToProps)(QuickFieldAdd);

export default ConnectedQuickFieldAdd;
