import { SignDrawerActions } from '../../actions';

export interface SignDrawerOpen {
  open: boolean;
}

const defaultState: SignDrawerOpen = {
  open: false,
};

export default function signDrawerReducer(state: SignDrawerOpen = defaultState, action: any) {
  switch (action.type) {
    case SignDrawerActions.SET_SIGN_DRAWER_OPEN:
      return { ...state, open: action.open };
    default:
      return state;
  }
}
