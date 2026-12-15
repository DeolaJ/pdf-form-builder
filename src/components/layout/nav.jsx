import React from 'react';
import PropTypes from 'prop-types';
import Logo from '../partials/logo';
import HeaderContainer from '../partials/header-container';

const Nav = ({ children }) => (
  <HeaderContainer background="#21175E">
    <Logo />
    {children}
  </HeaderContainer>
);

Nav.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Nav;
