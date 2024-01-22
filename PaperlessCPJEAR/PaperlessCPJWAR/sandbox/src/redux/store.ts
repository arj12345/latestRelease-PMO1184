import { applyMiddleware, createStore, } from 'redux';
import thunkMiddleware from 'redux-thunk';
import rootReducer from './reducers';

const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));
const state = store.getState();

export type RootState = typeof state;
export type DispatchType = typeof store.dispatch
export default store;
