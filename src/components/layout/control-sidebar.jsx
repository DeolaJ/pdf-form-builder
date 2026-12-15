import React from 'react';
import PropTypes from 'prop-types';
import Sidebar from '../partials/sidebar';
import ControlTab from './control-tab';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const ControlSidebar = ({
  active, setActiveSidebar, createClickedNewElement, activeSidebar,
  setPreviewState, previewState,
}) => (
  <Sidebar
    position="left"
    title="Controls"
    active={active}
    setActiveSidebar={setActiveSidebar}
    activeSidebar={activeSidebar}
    rightPadding={0}
    leftPadding={36}
    headerBackground="#E5E5E5"
    headerColor="#A4A3A3"
  >
    <ErrorBoundary undo>
      <ControlTab
        createClickedNewElement={createClickedNewElement}
        setPreviewState={setPreviewState}
        previewState={previewState}
      />
    </ErrorBoundary>
  </Sidebar>
);

ControlSidebar.propTypes = {
  active: PropTypes.bool.isRequired,
  setActiveSidebar: PropTypes.func.isRequired,
  createClickedNewElement: PropTypes.func.isRequired,
  setPreviewState: PropTypes.func.isRequired,
  activeSidebar: PropTypes.string.isRequired,
  previewState: PropTypes.bool.isRequired,
};

export default ControlSidebar;
