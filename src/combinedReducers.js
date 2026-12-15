import { combineReducers } from 'redux';
import design from './reducers/design';
import header from './reducers/header';
import element from './reducers/element';
import sidebar from './reducers/sidebar';
import field from './reducers/field';
import errors from './reducers/errors';
import undoable from './reducers/undoable';

// To handle undo & redo for some reducers
const undoReducers = undoable(combineReducers({
  element,
  design,
}));

export default combineReducers({
  header,
  sidebar,
  field,
  errors,
  undoReducers,
});
