import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const wait = (value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), 450));

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("pulseboard-users") || "[]");
  } catch {
    return [];
  }
};

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { getState, rejectWithValue }) => {
    const user = getState().auth.registeredUsers.find(
      (registeredUser) => registeredUser.email === email.trim().toLowerCase(),
    );
    if (!user)
      return rejectWithValue(
        "No account found for this email. Please register first.",
      );
    if (user.password !== password)
      return rejectWithValue("That password is incorrect.");
    return wait({
      email: user.email,
      name: user.name,
      token: `demo-${Date.now()}`,
    });
  },
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { getState, rejectWithValue }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const alreadyRegistered = getState().auth.registeredUsers.some(
      (registeredUser) => registeredUser.email === normalizedEmail,
    );
    if (alreadyRegistered)
      return rejectWithValue("An account with this email already exists.");
    return wait({
      email: normalizedEmail,
      name: name.trim(),
      password,
      token: `demo-${Date.now()}`,
    });
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    registeredUsers: readUsers(),
    status: "idle",
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(register.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;
        state.registeredUsers.push({
          name: action.payload.name,
          email: action.payload.email,
          password: action.payload.password,
        });
        state.user = {
          name: action.payload.name,
          email: action.payload.email,
          token: action.payload.token,
        };
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
