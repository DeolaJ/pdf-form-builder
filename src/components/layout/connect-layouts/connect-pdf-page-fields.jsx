import { connect } from 'react-redux';
import PDFPageFields from '../pdf-page-fields';
import actions from '../../../actions';
import { selectEditableFields, selectDeepPDFDesign, selectUnEditableFields } from '../../../selectors';

const mapStateToProps = (state) => ({
  pdfDesign: selectDeepPDFDesign(state),
  pageInfo: state.undoReducers.present.element.pageInfo,
  controlClicked: state.field.controlClicked,
  elements: state.field.editingField ? selectEditableFields(state) : selectUnEditableFields(state),
  fieldsListKey: state.field.fieldsListKey,
});

const mapDispatchToProps = (dispatch) => ({
  doSetPageInfo(info, value) {
    dispatch(actions.doSetPageInfo(info, value));
  },
});

const ConnectedPDFPageFields = connect(mapStateToProps, mapDispatchToProps)(PDFPageFields);

export default ConnectedPDFPageFields;
