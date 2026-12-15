import { connect } from 'react-redux';
import actions from '../../../../actions';
import RowDropdownOption from '../row-dropdown';
import { selectDeepPageElementsObject } from '../../../../selectors';

const mapStateToProps = (state) => ({
  pageElements: selectDeepPageElementsObject(state),
});

const mapDispatchToProps = (dispatch) => ({
  doProcessNewRowControlTemp(value, rowInternalId, identifiers) {
    dispatch(actions.doProcessNewRowControlTemp(value, rowInternalId, identifiers));
  },
});

const ConnectedRowDropdownOption = connect(mapStateToProps, mapDispatchToProps)(RowDropdownOption);

export default ConnectedRowDropdownOption;
