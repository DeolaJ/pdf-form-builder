import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';

const FieldsListWrapper = styled.div`
  border: 1px solid black;
`;

const FieldsList = ({ children }) => (
  <FieldsListWrapper>
    {children}
  </FieldsListWrapper>
);

FieldsList.propTypes = {
  children: PropTypes.node.isRequired,
};

export default FieldsList;
