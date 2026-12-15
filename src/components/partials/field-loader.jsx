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

const FieldLoaderWrapper = styled.div`
  width: 100%;
  padding: 2rem;
  background-color: white;

  &.active-column {
    .option {

      &.name {
        width: 25%;
        height: 10px;
        border-radius: 23px;
        margin-bottom: 2.5rem;
      }

      &.control {
        height: 10px;
        border-radius: 20px;
        margin-bottom: 3rem;
      }
    }
  }

  .animate {
    animation : ${shimmer} 2s infinite;
    background: linear-gradient(to right, #eff1f3 4%, #e2e2e2 25%, #eff1f3 36%);
    background-size: 1000px 100%;
  }
`;

const FieldLoader = () => (
  <FieldLoaderWrapper className="loading-skeleton-responses active-column">
    <div className="wrapper">
      <div className="option animate name" />
      <div className="option animate control" />
      <div className="option animate control" />
      <div className="option animate control" />
      <div className="option animate control" />
      <div className="option animate control" />
      <div className="option animate control" />
    </div>
  </FieldLoaderWrapper>
);

export default FieldLoader;
