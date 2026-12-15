/* eslint-disable max-lines-per-function */
import React from 'react';
import Button from '../partials/button';
import HorList from '../partials/horizontal-list';

const DummyPDFActions = () => (
  <HorList direction="right" spacing={60}>
    <Button
      text="Download PDF"
      type="primary"
      disabled
    />
  </HorList>
);

export default DummyPDFActions;
