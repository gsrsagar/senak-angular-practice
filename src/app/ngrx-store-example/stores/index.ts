import { User } from "./models";
import { userReducer, UserState } from "./reducers";



export interface AppState { users: UserState; }
export const reducers = { reducers:userReducer}