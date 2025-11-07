import { Action, applyMiddleware, createStore, } from 'redux';
import thunkMiddleware, { ThunkDispatch } from 'redux-thunk';
import rootReducer from './reducers';

const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));
const state = store.getState();

export type RootState = typeof state;

export type DispatchType = ThunkDispatch<RootState, void, Action>
export default store;
