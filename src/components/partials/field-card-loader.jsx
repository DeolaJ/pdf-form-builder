import React from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }

  100% {
    background-position: 1000px 0;
  }
`;

const FieldCardLoaderWrapper = styled.div`
  width: 100%;
  padding: 3.5rem 0;

  .option {
    &.control {
      height: 10px;
      border-radius: 20px;
    }
  }

  .animate {
    animation : ${shimmer} 1200ms infinite;
    background: linear-gradient(to right, #eff1f3 4%, #e2e2e2 25%, #eff1f3 36%);
    background-size: 1000px 100%;
  }
`;

const FieldCardLoader = () => (
  <FieldCardLoaderWrapper className="loading-skeleton-responses active-column">
    <div className="wrapper">
      <div className="option animate control" />
    </div>
  </FieldCardLoaderWrapper>
);

export default FieldCardLoader;
