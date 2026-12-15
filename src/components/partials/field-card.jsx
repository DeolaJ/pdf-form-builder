/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable max-lines-per-function */
import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import styled from '@emotion/styled';
import PropTypes from 'prop-types';
import { FiEdit, FiCopy, FiTrash } from 'react-icons/fi';
import Button from './button';
import PageFieldCard from './page-field-card';
import FieldWrapper from './field-wrapper';
import FieldActions from './field-actions';
import ControlPropType from './prop-types/control-proptype';

const ElementWrapper = styled.div`
  flex-basis: calc(50% - 1.125rem);
  color: #252525;
  font-size: .875rem;
  padding: .3125rem 1rem;
  background: #F9F9F9;
  border: 1px solid #F3F3F3;
  border-radius: 2px;
  margin-bottom: 1.25rem;
  text-transform: capitalize;

  p {
    text-align: center;
    margin: 0;
  }
`;

const ElementClone = styled(ElementWrapper)`

  ~ div {
    transform: none!important;
  }
`;

const FieldCard = ({
  type,
  ctrl,
  id = fieldCardDefaultProps.id,
  index = fieldCardDefaultProps.index,
  elementType = fieldCardDefaultProps.elementType,
  createClickedNewElement = fieldCardDefaultProps.createClickedNewElement,
  deleteElement = fieldCardDefaultProps.deleteElement,
  duplicateElement = fieldCardDefaultProps.duplicateElement,
  editFieldControl = fieldCardDefaultProps.editFieldControl,
}) => {
  switch (type) {
    case 'element': {
      return (
        <Draggable
          draggableId={elementType}
          index={index}
        >
          {(provided, snapshot) => (
            <>
              <ElementWrapper
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                ref={provided.innerRef}
                isDragging={snapshot.isDragging}
                role="button"
                onClick={() => createClickedNewElement(ctrl)}
              >
                <p>{ctrl.props.title}</p>
              </ElementWrapper>
              {
                snapshot.isDragging && (
                  <ElementClone>
                    <p>{ctrl.props.title}</p>
                  </ElementClone>
                )
              }
            </>
          )}
        </Draggable>
      );
    }

    case 'page': {
      return (
        <Draggable
          draggableId={id}
          index={index}
        >
          {(provided, snapshot) => (
            <FieldWrapper
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              ref={provided.innerRef}
              isDragging={snapshot.isDragging}
              draggingOver={snapshot.draggingOver}
            >
              <PageFieldCard
                ctrl={ctrl}
              />
              {
                !snapshot.isDragging && (
                  <FieldActions>
                    <Button
                      type="icon"
                      text={<FiEdit size={16} />}
                      ariaLabel="Edit field"
                      onClick={() => editFieldControl(ctrl)}
                    />
                    <Button
                      type="icon"
                      text={<FiCopy size={16} />}
                      ariaLabel="Duplicate field"
                      onClick={() => duplicateElement(ctrl, index)}
                    />
                    <Button
                      type="icon"
                      text={<FiTrash size={16} />}
                      ariaLabel="Delete field"
                      onClick={() => deleteElement(ctrl)}
                    />
                  </FieldActions>
                )
              }
            </FieldWrapper>
          )}
        </Draggable>
      );
    }

    default: return null;
  }
};

const fieldCardDefaultProps = {
  elementType: '',
  id: '',
  index: 0,
  deleteElement: () => null,
  duplicateElement: () => null,
  createClickedNewElement: () => null,
  editFieldControl: () => null,
};

FieldCard.propTypes = {
  type: PropTypes.string.isRequired,
  id: PropTypes.string,
  index: PropTypes.number,
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  elementType: PropTypes.string,
  duplicateElement: PropTypes.func,
  deleteElement: PropTypes.func,
  createClickedNewElement: PropTypes.func,
  editFieldControl: PropTypes.func,
};

export default FieldCard;
