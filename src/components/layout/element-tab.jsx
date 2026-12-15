/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { Droppable } from '@hello-pangea/dnd';
import { elements, createControlForType } from '../../lib/element-lib';
import FieldCard from '../partials/field-card';

const ElementTabWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  background-color: white;
  padding: 1.75rem 2.25rem;
`;

const FieldHeader = styled.h3`
  width: 100%;
  margin: 1.2rem 0 1rem;
  font-weight: 400;
  color: #A4A3A3;
  font-size: 14px;
  line-height: 18px;
`;

const HorizontalDivider = styled.div`
  width: calc(100% + 4.5rem);
  margin-top: .58rem;
  margin-left: -2.25rem;
  margin-right: -2.25rem;
  background: #E6E6E6;
  height: 1px;
`;

const ElementTab = ({
  createClickedNewElement,
}) => {
  const elementsArray = Object.keys(elements);

  return (
    <Droppable
      droppableId="elements-tab"
      isDropDisabled
    >
      {(provided) => (
        <ElementTabWrapper
          ref={provided.innerRef}
          {...provided.droppableProps}
        >
          {
            elementsArray.map((element, index) => (
              <React.Fragment key={element}>
                {
                  element === 'media_header' && (
                    <>
                      <HorizontalDivider />
                      <FieldHeader>
                        Structure
                      </FieldHeader>
                    </>
                  )
                }
                <FieldCard
                  type="element"
                  elementType={element}
                  id={`${index}`}
                  index={index}
                  ctrl={createControlForType(element)}
                  createClickedNewElement={createClickedNewElement}
                />
              </React.Fragment>
            ))
          }
          {provided.placeholder}
        </ElementTabWrapper>
      )}
    </Droppable>
  );
};

ElementTab.propTypes = {
  createClickedNewElement: PropTypes.func.isRequired,
};

export default ElementTab;
