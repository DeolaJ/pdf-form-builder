/* eslint-disable max-lines-per-function */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import PropTypes from 'prop-types';
import { Draggable } from '@hello-pangea/dnd';
import { FiEdit, FiTrash } from 'react-icons/fi';
import Button from '../partials/button';
import FieldWrapper from '../partials/field-wrapper';
import {
  fieldStylesDefaults, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const RowComponent = ({
  id = rowComponentDefaultProps.id,
  index = rowComponentDefaultProps.index,
  ctrl,
  doSetActiveControl = rowComponentDefaultProps.doSetActiveControl,
  doDeleteRowElement = rowComponentDefaultProps.doDeleteRowElement,
  rowInternalId = rowComponentDefaultProps.rowInternalId,
  activeSidebar = rowComponentDefaultProps.activeSidebar,
  setActiveSidebar = rowComponentDefaultProps.setActiveSidebar,
  RowControlComponent,
  type,
  fieldStyles = rowComponentDefaultProps.fieldStyles,
}) => {
  switch (type) {
    case 'page': {
      const editRowFieldControl = async (control) => {
        // Sets the active Field control that's being edited and opens the Field Sidebar
        await doSetActiveControl(control, rowInternalId, index, 'row');
        if (activeSidebar !== 'field') {
          setActiveSidebar('field');
        }
      };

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
            >
              <RowControlComponent
                ctrl={ctrl}
                inRow
                type="page"
                fieldStyles={fieldStyles}
              />
              {
                !snapshot.isDragging && (
                  <>
                    <Button
                      type="icon"
                      text={<FiEdit size={16} />}
                      ariaLabel="Edit row field"
                      onClick={() => editRowFieldControl(ctrl)}
                    />
                    <Button
                      type="icon"
                      text={<FiTrash size={16} />}
                      ariaLabel="Delete row field"
                      onClick={() => doDeleteRowElement(rowInternalId, index)}
                    />
                  </>
                )
              }
            </FieldWrapper>
          )}
        </Draggable>
      );
    }

    case 'page-preview': {
      return (
        <RowControlComponent
          ctrl={ctrl}
          inRow
          type="page"
          fieldStyles={fieldStyles}
        />
      );
    }

    default: return null;
  }
};

const rowComponentDefaultProps = {
  id: '',
  index: -1,
  rowInternalId: '',
  editRowFieldControl: () => null,
  doDeleteRowElement: () => null,
  doSetActiveControl: () => null,
  setActiveSidebar: () => null,
  activeSidebar: '',
  controlIndex: -1,
  fieldStyles: fieldStylesDefaults,
};

RowComponent.propTypes = {
  id: PropTypes.string,
  index: PropTypes.number,
  ctrl: PropTypes.shape(ControlPropType).isRequired,
  rowInternalId: PropTypes.string,
  editRowFieldControl: PropTypes.func,
  doDeleteRowElement: PropTypes.func,
  doSetActiveControl: PropTypes.func,
  setActiveSidebar: PropTypes.func,
  activeSidebar: PropTypes.string,
  controlIndex: PropTypes.number,
  RowControlComponent: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
};

export default RowComponent;
