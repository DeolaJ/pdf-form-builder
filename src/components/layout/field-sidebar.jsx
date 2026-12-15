/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import loadable from '../../lib/loadable';
import { FiCheck, FiRefreshCw, FiX } from 'react-icons/fi';
import Sidebar from '../partials/sidebar';
import Button from '../partials/button';
import ControlPropType from '../partials/prop-types/control-proptype';
import FieldLoader from '../partials/field-loader';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const LazyFieldSettings = loadable(
  () => import(
    /* webpackChunkName: "Field Sidebar" */
    './field-settings'
  ),
  {
    fallback: <FieldLoader />,
  },
);

const FieldSidebarActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  box-shadow: 0px -4px 4px rgba(0, 0, 0, 0.04);
  padding: .825rem 1.5rem;
  position: sticky;
  background: white;
  bottom: 0;
  left: 0;

  button {
    margin-left: 0;
    font-size: 12px;

    + button {
      margin-left: .5rem;
    }

    img {
      width: 11px;
    }
  }

  .save-button {
    color: #08BD37;
  }

  .reset-button {
    color: #252525;
  }

  .cancel-button {
    color: #E83C26;
  }
`;

const FieldSettingWrapper = styled.div`
  background-color: white;
  padding: 0;
`;

const FieldSidebar = ({
  active, setActiveSidebar, doUpdatePageElementField, doResetFieldEdit, activeSidebar,
  controlIndex, rowInternalId, doEditActiveControl, ctrl,
}) => (
  <Sidebar
    position="right"
    title="Field Settings"
    active={active}
    activeSidebar={activeSidebar}
    setActiveSidebar={setActiveSidebar}
    rightPadding={24}
    leftPadding={24}
    headerBackground="#43359B"
    headerColor="white"
  >
    <FieldSettingWrapper>
      <ErrorBoundary
        undo
      >
        <LazyFieldSettings
          ctrl={ctrl}
          setControlOption={doEditActiveControl}
        />
      </ErrorBoundary>
      {
        ctrl.type !== 'add_row' && (
          <FieldSidebarActions>
            <Button
              type="secondary icon"
              className="save-button"
              leftIcon={<FiCheck size={16} />}
              text="Save"
              ariaLabel="Save field changes"
              onClick={() => doUpdatePageElementField(ctrl, rowInternalId, controlIndex)}
            />
            <Button
              type="secondary icon"
              className="reset-button"
              leftIcon={<FiRefreshCw size={16} />}
              text="Reset"
              ariaLabel="Reset field to original state"
              onClick={doResetFieldEdit}
            />
            <Button
              type="secondary icon"
              className="cancel-button"
              leftIcon={<FiX size={16} />}
              text="Cancel"
              ariaLabel="Cancel field editing"
              onClick={() => setActiveSidebar('')}
            />
          </FieldSidebarActions>
        )
      }
    </FieldSettingWrapper>
  </Sidebar>
);

FieldSidebar.propTypes = {
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  doEditActiveControl: PropTypes.func.isRequired,
  active: PropTypes.bool.isRequired,
  setActiveSidebar: PropTypes.func.isRequired,
  doUpdatePageElementField: PropTypes.func.isRequired,
  doResetFieldEdit: PropTypes.func.isRequired,
  activeSidebar: PropTypes.string.isRequired,
  rowInternalId: PropTypes.string.isRequired,
  controlIndex: PropTypes.number.isRequired,
};

export default FieldSidebar;
