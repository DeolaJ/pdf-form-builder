import { connect } from 'react-redux';
import FieldListReset from '../field-list-reset';

const mapStateToProps = (state) => ({
  fieldsListKey: state.field.fieldsListKey,
});

const mapDispatchToProps = () => ({
});

const ConnectedFieldListReset = connect(mapStateToProps, mapDispatchToProps)(
  FieldListReset,
);

export default ConnectedFieldListReset;
