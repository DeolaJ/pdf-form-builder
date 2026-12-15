import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import throttle from 'lodash/throttle';
import rootReducer from './combinedReducers';
import logger from './logger';
import { loadInfo, saveInfo } from './localStorage';

export default function makeStore() {
  const middleware = [thunk];
  if (process.env.NEXT_PUBLIC_REDUX_LOGGER === 'true') {
    middleware.push(logger);
  }

  const store = createStore(rootReducer, loadInfo(), applyMiddleware(...middleware));

  // Persist the builder state to localStorage at most once per second.
  store.subscribe(throttle(() => saveInfo(store.getState()), 1000));

  return store;
}
