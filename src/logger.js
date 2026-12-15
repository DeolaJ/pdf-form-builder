// Logs every dispatched action and the resulting state during development.
const logger = (store) => (next) => (action) => {
  if (process.env.NODE_ENV === 'production') {
    return next(action);
  }
  console.group(!action.type ? 'ASYNC_ACTION' : action.type);
  console.info('dispatching', action);
  const result = next(action);
  console.log('next state', store.getState());
  console.groupEnd();
  return result;
};

export default logger;
