import React from 'react';
import styled from '@emotion/styled';

const PlaceholderWrapper = styled.div`
  margin-top: 2rem;
  border: 1px dashed rgba(0, 0, 0, .2);
  border-radius: 3px;
  position: relative;
  padding: 1.625rem;
  text-align: center;
  font-size: 18px;
  line-height: 23px;
  color: #727272;
`;

const FieldDropPlaceholder = () => (
  <PlaceholderWrapper>
    Click on Controls, then drag and drop Fields to create PDF.
  </PlaceholderWrapper>
);

export default FieldDropPlaceholder;
