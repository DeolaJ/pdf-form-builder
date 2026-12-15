import { connect } from 'react-redux';
import ElementTab from './layout/element-tab';

const mapStateToProps = (state) => ({
  isMobile: state.header.isMobile,
});

const mapDispatchToProps = () => ({
});

const ConnectedElementTab = connect(mapStateToProps, mapDispatchToProps)(ElementTab);

export default ConnectedElementTab;
