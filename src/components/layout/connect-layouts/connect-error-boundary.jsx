import { connect } from 'react-redux';
import ErrorBoundary from '../../partials/error-boundary';
import actions from '../../../actions';
import { selectActiveUndo } from '../../../selectors';

const mapStateToProps = (state) => ({
  activeUndo: selectActiveUndo(state),
  hasError: state.errors.hasError,
});

const mapDispatchToProps = (dispatch) => ({
  undoProgress() {
    dispatch(actions.undoProgress());
  },
  doRestartPDFEdit() {
    dispatch(actions.doRestartPDFEdit());
  },
  setErrorState(status) {
    dispatch(actions.setErrorState(status));
  },
});

const ConnectedErrorBoundary = connect(mapStateToProps, mapDispatchToProps)(ErrorBoundary);

export default ConnectedErrorBoundary;
