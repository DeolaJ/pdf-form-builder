/* eslint-disable max-lines-per-function */
/* eslint-disable react/jsx-fragments */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import loadable from '../../lib/loadable';
import styled from '@emotion/styled';
import HorList from '../partials/horizontal-list';
import ELementTab from './element-tab';
import { preloadComponent } from '../../utils/utils';
import FieldLoader from '../partials/field-loader';
import ErrorBoundary from './connect-layouts/connect-error-boundary';

const LazyDesignTab = loadable(
  () => import(
    /* webpackChunkName: "Design Tab" */
    '../connect-design'
  ),
  {
    fallback: <FieldLoader />,
  },
);

const TabButton = styled.button`
  color: white;
  border: none;
  font-size: .875rem;
  font-weight: 500;
  flex: 1;
  border: none;
  background: transparent;
  line-height: 20px;
  text-align: ${(props) => (props.position)};
  padding: ${(props) => (
    props.position === 'left'
      ? '1rem 0 1rem 2.25rem'
      : '1rem 2.25rem 1rem 0'
  )};
  opacity: ${(props) => (
    props.active
      ? '1'
      : '.4'
  )};
  margin: 0;

  p {
    margin: 0;
    border-right: ${(props) => (props.active && props.position === 'left' ? '1px solid #DBDBDB' : null)};
    border-left: ${(props) => (props.active && props.position === 'right' ? '1px solid #DBDBDB' : null)};
  }
`;

const TabContentWrapper = styled.div`
  border: 1px solid rgba(196, 196, 196, 0.2);
`;

const ControlTab = ({
  createClickedNewElement, setPreviewState, previewState,
}) => {
  const defaultTab = previewState ? 'design' : 'element';
  const [tab, setTab] = useState(defaultTab);

  useEffect(() => {
    preloadComponent(LazyDesignTab);
  }, []);

  return (
    <>
      <HorList background="#43359B" border="1px solid rgba(196, 196, 196, 0.2)" sticky stickyTop={50.8}>
        <TabButton
          position="left"
          onClick={() => {
            setTab('element');
            setPreviewState(false);
          }}
          active={tab === 'element'}
        >
          <p>
            Fields
          </p>
        </TabButton>
        <TabButton
          position="right"
          onClick={() => {
            setTab('design');
            setPreviewState(true);
          }}
          active={tab === 'design'}
        >
          <p>
            Customise
          </p>
        </TabButton>
      </HorList>
      <TabContentWrapper>
        <ErrorBoundary undo>
          {
            tab === 'element' && (
              <ELementTab
                createClickedNewElement={createClickedNewElement}
              />
            )
          }
          {
            tab === 'design' && (
              <LazyDesignTab />
            )
          }
        </ErrorBoundary>
      </TabContentWrapper>
    </>
  );
};

ControlTab.propTypes = {
  createClickedNewElement: PropTypes.func.isRequired,
  setPreviewState: PropTypes.func.isRequired,
  previewState: PropTypes.bool.isRequired,
};

export default ControlTab;
