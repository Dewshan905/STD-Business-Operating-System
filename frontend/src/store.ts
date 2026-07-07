import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

type SessionState = {
  accessToken: string | null;
  role: string;
  branchId: string | null;
  theme: "light" | "dark";
};

const initialState: SessionState = {
  accessToken: localStorage.getItem("std_access_token"),
  role: "OWNER",
  branchId: null,
  theme: "light"
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setAccessToken(state, action: PayloadAction<string | null>) {
      state.accessToken = action.payload;
      if (action.payload) localStorage.setItem("std_access_token", action.payload);
      else localStorage.removeItem("std_access_token");
    },
    setTheme(state, action: PayloadAction<"light" | "dark">) {
      state.theme = action.payload;
      document.documentElement.classList.toggle("dark", action.payload === "dark");
    }
  }
});

export const { setAccessToken, setTheme } = sessionSlice.actions;

export const store = configureStore({
  reducer: {
    session: sessionSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

