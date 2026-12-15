/* eslint-disable prefer-template */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';

// Horizontal list wrapper
const ListBlock = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${(props) => (props.background ? props.background : null)};
  border: ${(props) => (props.border ? props.border : null)};

  ${(props) => (props.sticky && `
    position: sticky;
    top: ${`${props.stickyTop}px` || '0'};
    z-index: 4;
  `)}

  > * + * {
    margin-left: ${(props) => (props.spacing ? (props.spacing + 'px') : '1.5rem')};
  }
`;

const HorList = ({
  direction = horListDefaultProps.direction,
  children,
  spacing = horListDefaultProps.spacing,
  background = horListDefaultProps.background,
  border = horListDefaultProps.border,
  sticky = horListDefaultProps.sticky,
  stickyTop = horListDefaultProps.stickyTop,
}) => (
  <ListBlock
    direction={direction}
    spacing={spacing}
    background={background}
    border={border}
    sticky={sticky}
    stickyTop={stickyTop}
  >
    {children}
  </ListBlock>
);

const horListDefaultProps = {
  direction: 'left',
  spacing: 0,
  background: '',
  border: '',
  sticky: false,
  stickyTop: 0,
};

HorList.propTypes = {
  children: PropTypes.node.isRequired,
  direction: PropTypes.string,
  spacing: PropTypes.number,
  background: PropTypes.string,
  border: PropTypes.string,
  sticky: PropTypes.bool,
  stickyTop: PropTypes.number,
};

export default HorList;
