import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type UserRole = "employee" | "manager" | "hr" | "admin";

export type AuthUser = {
  id: string;
  email?: string;
  name?: string;
  avatar?: string;
  role: UserRole;
  permissions?: string[];
  department?: string;
  designation?: string;
  salary?: number;
  isOnboarding?: boolean;
};

export type AuthState = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: AuthUser | null;
};

const roleUsers: Record<UserRole, AuthUser> = {
  employee: {
    id: "emp-001",
    name: "Sarah Johnson",
    email: "sarah@workflow.io",
    role: "employee",
    department: "Engineering",
    designation: "Senior Developer",
    isOnboarding: false,
  },
  manager: {
    id: "mgr-001",
    name: "Michael Chen",
    email: "michael@workflow.io",
    role: "manager",
    department: "Engineering",
    designation: "Engineering Manager",
    isOnboarding: false,
  },
  hr: {
    id: "hr-001",
    name: "Priya Sharma",
    email: "priya@workflow.io",
    role: "hr",
    department: "Human Resources",
    designation: "HR Specialist",
    isOnboarding: false,
  },
  admin: {
    id: "admin-001",
    name: "David Williams",
    email: "david@workflow.io",
    role: "admin",
    department: "Administration",
    designation: "System Administrator",
    isOnboarding: false,
  },
};

const initialState: AuthState = {
  isAuthenticated: true,
  isLoading: false,
  user: roleUsers.employee,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: AuthUser | null }>) => {
      state.user = action.payload.user;
      state.isAuthenticated = Boolean(action.payload.user);
      state.isLoading = false;
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    updateUser: (state, action: PayloadAction<Partial<AuthUser>>) => {
      if (!state.user) return;
      state.user = { ...state.user, ...action.payload };
    },
    switchRole: (state, action: PayloadAction<UserRole>) => {
      state.user = roleUsers[action.payload];
      state.isAuthenticated = true;
    },
    toggleOnboarding: (state) => {
      if (state.user?.isOnboarding) {
        // Switch back to employee
        state.user = roleUsers.employee;
      } else {
        state.user = {
          id: "new-001",
          name: "Alex Rivera",
          email: "alex@workflow.io",
          role: "employee",
          department: "Engineering",
          designation: "Software Engineer",
          isOnboarding: true,
        };
      }
    },
    clearCredentials: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
  },
});

export const {
  setCredentials,
  clearCredentials,
  updateUser,
  setAuthLoading,
  switchRole,
  toggleOnboarding,
} = authSlice.actions;

export const authReducer = authSlice.reducer;