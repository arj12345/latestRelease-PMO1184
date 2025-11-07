import {SET_NUMBER_OF_LAYERS, SignDrawerActions} from '../../actions';

export interface UIInterface {
  drawerOpen: boolean;
  layers: number;
}

const defaultState: UIInterface = {
  drawerOpen: false,
  layers: 0
};

export default function uiReducer(state: UIInterface = defaultState, action: any) {
  switch (action.type) {
    case SignDrawerActions.SET_SIGN_DRAWER_OPEN:
      return { ...state, drawerOpen: action.open };
    case SET_NUMBER_OF_LAYERS:
      return { ...state, layers: action.layers };
    default:
      return state;
  }
}
