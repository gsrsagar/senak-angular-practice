import { createAction, props } from "@ngrx/store";
import { User } from "./models";

export const loadUsers = createAction("load users from [API] call");
export const loadUsersSuccess =
    createAction("loaded users from [API Call] success",
        props<{ incoming: User[] }>()
    );
export const loadUserById = createAction(
    "Load user by Id using [API Call]", props<{ id: number }>());

export const loadUsersFailure = createAction('[User API] Load Users Failure',
    props<{ error: string }>()
);
export const addUser = createAction('[User Page] Add User',
    props<{ user: User }>()
);
export const updateUser = createAction('[User Page] Update User',
    props<{ user: User }>()
);

export const deleteUser = createAction('[User Page] Delete User',
    props<{ id: number }>()
);    