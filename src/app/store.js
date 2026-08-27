import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

const persistedAuth = JSON.parse(
  localStorage.getItem("pulseboard-auth") || "null",
);
const persistedUsers = JSON.parse(
  localStorage.getItem("pulseboard-users") || "[]",
);

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  preloadedState: {
    auth: persistedAuth
      ? {
          ...persistedAuth,
          registeredUsers: persistedAuth.registeredUsers || persistedUsers,
        }
      : { registeredUsers: persistedUsers },
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

store.subscribe(() => {
  localStorage.setItem(
    "pulseboard-auth",
    JSON.stringify(store.getState().auth),
  );
  localStorage.setItem(
    "pulseboard-users",
    JSON.stringify(store.getState().auth.registeredUsers),
  );
});
