/* eslint-disable prefer-template */
/* eslint-disable max-lines-per-function */
import React, { useRef, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { FiSettings } from 'react-icons/fi';
import HeaderContainer from './header-container';
import SlideArrow from './slide-arrow';

const SidebarContainer = styled.div`
  width: 30%;
  position: sticky;
  transition: margin 500ms cubic-bezier(0.42, 0, 0.25, 0.92);
  transition-delay: ${(props) => (
    (props.position === 'right') && (props.activeSidebar === 'field')
      ? '300ms'
      : null
  )};
  margin-left: ${(props) => (
    (props.position === 'left') && !props.active
      ? '-30%'
      : null
  )};
  margin-left: ${(props) => (
    (props.position === 'left') && props.active
      ? '0'
      : null
  )};
  margin-right: ${(props) => (
    (props.position === 'left') && !props.active && (props.activeSidebar !== 'field')
      ? '210px'
      : null
  )};
  margin-right: ${(props) => (
    (props.position === 'right') && !props.active
      ? '-30%'
      : null
  )};
  max-height: ${(props) => ('calc(100vh - ' + props.maxHeight + 'px)')};

  ${(props) => (props.position === 'left' ? `
    margin-top: -3.125rem;
    position: relative;
    z-index: 100;
  ` : null)};

  ${(props) => (props.active && `
    overflow-x: hidden;
    overflow-y: scroll;
  `)}

  .slide-arrow img {
    width: ${(props) => (props.position === 'left' ? '1.125rem' : '.625rem')};
  }
`;

const PlaceholderButton = styled.button`
  border-radius: 0 200px 200px 0;
  background-color: white;
  padding: 1.625rem 4.125rem 1.625rem 2rem;
  position: absolute;
  z-index: 0;
  font-size: 1.125rem;
  color: #252525;
  visibility: hidden;
  opacity: 0;
  right: 0;
  transform: translateX(100%);
  transition: opacity 300ms cubic-bezier(0.42, 0, 0.25, 0.92), 
  visibility 300ms cubic-bezier(0.42, 0, 0.25, 0.92);
  top: 3.125rem;
  border: 1px solid #E6E6E6;
  box-shadow: 0px 4px 10px rgba(196, 196, 196, 0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  img {
    margin-right: 2.25rem;
    width: 22px;
  }

  &.active {
    visibility: visible;
    opacity: 1;
  }
`;

const SidebarTitle = styled.div`
  font-weight: 400;
  font-size: 1.125rem;
  line-height: 23px;
  letter-spacing: 0.02rem;
  color: ${(props) => (props.headerColor)};
`;

const Sidebar = ({
  position, children, title, active, setActiveSidebar, activeSidebar,
  leftPadding = sidebarDefaultProps.leftPadding,
  rightPadding = sidebarDefaultProps.rightPadding,
  headerBackground = sidebarDefaultProps.headerBackground,
  headerColor = sidebarDefaultProps.headerColor,
}) => {
  const [height, setHeight] = useState(0);
  const sidebarRef = useRef(null);
  useEffect(() => {
    const sidebarHeight = sidebarRef.current.getBoundingClientRect().top + window.scrollY;
    if (height !== sidebarHeight) {
      setHeight(sidebarHeight);
    }
  });

  return (
    <SidebarContainer
      position={position}
      activeSidebar={activeSidebar}
      active={active}
      id={activeSidebar}
      ref={sidebarRef}
      maxHeight={height}
    >
      {title === 'Controls' && (activeSidebar !== 'field') && (
        <PlaceholderButton
          position={position}
          className={!active ? 'active' : null}
          onClick={() => setActiveSidebar(`${title.split(' ')[0].toLowerCase()}`)}
        >
          <FiSettings size={22} />
          <span>
            {title}
          </span>
        </PlaceholderButton>
      )}
      <HeaderContainer
        mini
        leftPadding={leftPadding}
        rightPadding={rightPadding}
        background={headerBackground}
        sticky
      >
        <SidebarTitle headerColor={headerColor}>
          {title}
        </SidebarTitle>
        <SlideArrow
          position={position}
          setActiveSidebar={setActiveSidebar}
        />
      </HeaderContainer>
      <>
        {children}
      </>
    </SidebarContainer>
  );
};

const sidebarDefaultProps = {
  rightPadding: -1,
  leftPadding: -1,
  headerBackground: '',
  headerColor: '',
};

Sidebar.propTypes = {
  position: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  active: PropTypes.bool.isRequired,
  setActiveSidebar: PropTypes.func.isRequired,
  activeSidebar: PropTypes.string.isRequired,
  rightPadding: PropTypes.number,
  leftPadding: PropTypes.number,
  headerBackground: PropTypes.string,
  headerColor: PropTypes.string,
};

export default Sidebar;
