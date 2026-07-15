import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "./reducers";
import { User } from "./models";


export const usersFeatureSelector = createFeatureSelector<UserState>('users');
export const usersSelecter = createSelector(usersFeatureSelector, (state)=>state.users);
export const errorSelector = createSelector(usersFeatureSelector, (state)=>state.error);
export const loadingSelector = createSelector(usersFeatureSelector, (state)=>state.loading);