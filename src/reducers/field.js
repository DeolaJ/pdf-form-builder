import cloneDeep from 'lodash/cloneDeep';
import { createControlForType } from '../lib/element-lib';
import {
  SET_ACTIVE_CONTROL,
  EDIT_ACTIVE_CONTROL,
  CANCEL_FIELD_EDIT,
  RESET_FIELD_EDIT,
  RESET_FIELD_LIST,
  SCROLL_TO_FIELD,
} from '../actions/types';

const defaultState = {
  activeControl: {},
  previousControl: {},
  editingField: false,
  isRow: false,
  rowInternalId: '',
  controlIndex: -1,
  isTable: false,
  fieldsListKey: 1,
  controlClicked: '',
};

// eslint-disable-next-line max-lines-per-function, complexity
export default function fieldReducers(state = defaultState, action) {
  const { type, payload } = action;

  switch (type) {
    case SET_ACTIVE_CONTROL: {
      const {
        control, rowInternalId, isRow, controlIndex, isTable,
      } = payload;
      if (isRow) {
        return {
          ...state,
          previousControl: control,
          isRow,
          rowInternalId,
          controlIndex,
          activeControl: control,
          editingField: true,
        };
      }
      if (isTable) {
        return {
          ...state,
          previousControl: control,
          activeControl: control,
          isTable,
          editingField: true,
        };
      }
      return {
        ...state,
        previousControl: control,
        activeControl: control,
        editingField: true,
      };
    }

    case EDIT_ACTIVE_CONTROL: {
      const {
        controlProp, value, index, isTableProp, tablePropIndex,
      } = payload;
      const { isRow, isTable, activeControl: previousControl } = state;
      const activeControl = cloneDeep(previousControl);
      // Edit Row subcomponent
      if (isRow) {
        if (index || (index === 0)) {
          // If prop is an item in an array, or an object property
          activeControl.props[controlProp][index] = value;
        } else {
          // Regular props
          activeControl.props[controlProp] = value;
        }

        return {
          ...state,
          activeControl,
        };
      }
      // Edit Table subcomponent
      if (isTable) {
        const columnSize = previousControl.props.columns;

        // Edit Table subcomponent props
        if (isTableProp) {
          // If a particular column is deleted
          if (controlProp === 'columns') {
            activeControl.table_props.splice(index, 1);
            activeControl.props.column_types.splice(index, 1);
            activeControl.props.column_widths.splice(index, 1);
            activeControl.props.column_headers.splice(index, 1);

            activeControl.props[controlProp] = value;

            return {
              ...state,
              activeControl,
            };
          }

          if (index || (index === 0)) {
            // If prop is an item in an array, or an object property
            activeControl.table_props[tablePropIndex][controlProp][index] = value;
          } else {
            // Regular props
            activeControl.table_props[tablePropIndex][controlProp] = value;
          }

          return {
            ...state,
            activeControl,
          };
        }
        // If the columns are reduced
        if ((controlProp === 'columns') && (columnSize > value)) {
          if (index || (index === 0)) {
            // If specific column is deleted
            activeControl.table_props.splice(index, 1);
            activeControl.props.column_types.splice(index, 1);
            activeControl.props.column_widths.splice(index, 1);
            activeControl.props.column_headers.splice(index, 1);
            // If prop is an item in an array, or an object property
            activeControl.props[controlProp][index] = value;
          } else {
            activeControl.table_props.splice(value);
            activeControl.props.column_types.splice(value);
            activeControl.props.column_widths.splice(value);
            activeControl.props.column_headers.splice(value);
            // Regular props
            activeControl.props[controlProp] = value;
          }

          return {
            ...state,
            activeControl,
          };
        }
        // If the columns are increased
        if ((controlProp === 'columns') && (columnSize < value)) {
          for (let i = columnSize; i < value; i += 1) {
            activeControl.props.column_types.push('text_input');
            activeControl.props.column_widths.push(0);
            activeControl.props.column_headers.push('Column');

            const newTableProp = createControlForType('text_input');
            activeControl.table_props.push(newTableProp.props);
          }

          if (index || (index === 0)) {
            // If prop is an item in an array, or an object property
            activeControl.props[controlProp][index] = value;
          } else {
            // Regular props
            activeControl.props[controlProp] = value;
          }

          return {
            ...state,
            activeControl,
          };
        }

        // If a column type is changed
        if (controlProp === 'column_types') {
          const newTableProp = createControlForType(value);
          activeControl.table_props[index] = newTableProp.props;
        }
        if (index || (index === 0)) {
          // If prop is an item in an array, or an object property
          activeControl.props[controlProp][index] = value;
        } else {
          // Regular props
          activeControl.props[controlProp] = value;
        }

        return {
          ...state,
          activeControl,
        };
      }
      // Edit Regular fields
      if (index || (index === 0)) {
        // If prop is an item in an array, or an object property
        activeControl.props[controlProp][index] = value;
      } else {
        // Regular props
        activeControl.props[controlProp] = value;
      }
      // Update number of columns and row on Likert Table
      if (activeControl.type === 'matrix_rating') {
        if (controlProp === 'column_headers') {
          activeControl.props.columns = activeControl.props[controlProp].length;
        }
        if (controlProp === 'row_headers') {
          activeControl.props.rows = activeControl.props[controlProp].length;
        }
      }

      return {
        ...state,
        activeControl,
      };
    }

    case CANCEL_FIELD_EDIT: {
      return {
        ...state,
        activeControl: {},
        previousControl: {},
        editingField: false,
        rowInternalId: '',
        isRow: false,
        isTable: false,
        controlIndex: -1,
      };
    }

    case RESET_FIELD_EDIT: {
      const { previousControl, activeControl } = state;
      return {
        ...state,
        activeControl: {
          ...activeControl,
          ...previousControl,
        },
      };
    }

    case RESET_FIELD_LIST: {
      const { newFieldsKey } = payload;
      return {
        ...state,
        fieldsListKey: parseFloat(newFieldsKey, 10),
      };
    }

    case SCROLL_TO_FIELD: {
      return {
        ...state,
        controlClicked: payload,
      };
    }

    default: {
      return state;
    }
  }
}
