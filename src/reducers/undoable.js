/* eslint-disable max-statements */
/* eslint-disable max-lines-per-function */
import { toast } from 'react-toastify';
import {
  UNDO_PROGRESS,
  REDO_PROGRESS,
  RESTART_PROGRESS,
} from '../actions/types';
import { defaultState as defaultDesign } from './design';
import { defaultState as defaultElements } from './element';

function undoable(reducer) {
  const initialState = {
    past: [],
    present: reducer(undefined, {}),
    future: [],
  };

  return function newUndoableReducer(state = initialState, action) {
    const { past, present, future } = state;

    switch (action.type) {
      case UNDO_PROGRESS: {
        const previous = past[past.length - 1];
        const newPast = past.slice(0, past.length - 1);
        toast.success('Undo Saved');
        return {
          past: newPast,
          present: previous,
          future: [present, ...future],
        };
      }
      case REDO_PROGRESS: {
        const next = future[0];
        const newFuture = future.slice(1);
        toast.success('Redo Saved');
        return {
          past: [...past, present],
          present: next,
          future: newFuture,
        };
      }
      case RESTART_PROGRESS: {
        toast.success('All cleared!');

        // Ensure the history does not exceed 50
        if (past.length > 50) {
          return {
            past: [...past.slice(0, 49), present],
            present: {
              design: defaultDesign,
              element: defaultElements,
            },
            future: [],
          };
        }
        return {
          past: [...past, present],
          present: {
            design: defaultDesign,
            element: defaultElements,
          },
          future: [],
        };
      }
      default: {
        const newPresent = reducer(present, action);
        if (present === newPresent) {
          return state;
        }
        // Ensure the history does not exceed 50
        if (past.length > 50) {
          return {
            past: [...past.slice(0, 49), present],
            present: newPresent,
            future: [],
          };
        }
        return {
          past: [...past, present],
          present: newPresent,
          future: [],
        };
      }
    }
  };
}

export default undoable;
