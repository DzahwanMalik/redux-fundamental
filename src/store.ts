import { createStore } from "redux";
import rootReducer from "@/reducer";
import type { TodoAppState } from "@/types/TodoAppState.type";

const store = createStore(rootReducer);

export type RootState = TodoAppState;
export type AppDispatch = typeof store.dispatch;

export default store;
