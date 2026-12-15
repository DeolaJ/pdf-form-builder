/* eslint-disable max-lines-per-function */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import FieldWrapper from '../partials/field-wrapper';

const DummyRowComponent = () => (
  <Draggable
    draggableId="3480820580806"
    index={3480820580806}
  >
    {(provided, snapshot) => (
      <FieldWrapper
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        ref={provided.innerRef}
        isDragging={snapshot.isDragging}
        style={{ width: '1px', height: '1px', flex: 'none' }}
      />
    )}
  </Draggable>
);

export default DummyRowComponent;
