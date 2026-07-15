
import { User } from './models';
import { createReducer, on } from '@ngrx/store';
import * as AllActions from './actions';
// States

export interface UserState {
    users: User[],
    loading:boolean,
    error:string| null;
}

const initialState: UserState = { users: [], loading: false, error: null };

export const userReducer = createReducer(
    initialState,
    on(AllActions.loadUsers, state => ({ ...state, loading: true, error: null })),
    on(AllActions.loadUsersSuccess, (state, { incoming }) => ({ ...state, users: incoming, loading: false, error: null })),
    on(AllActions.addUser, (state, { user }) => ({ ...state, users: [...state.users, user] })),
    on(AllActions.deleteUser, (state, { id }) => ({ ...state, users: [...state.users.filter(x => x.id != id)] })),
    on(AllActions.updateUser, (state, { user }) => ({ ...state, users: state.users.map(u => u.id == user?.id ? user : u) })),
    on(AllActions.loadUsersFailure, (state, { error }) => ({ ...state, loading: false, error: error }))
)