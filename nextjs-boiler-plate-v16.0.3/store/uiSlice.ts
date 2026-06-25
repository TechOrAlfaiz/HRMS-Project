import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UIState = {
	sidebarOpen: boolean;

	loading: boolean;

	dialogOpen: boolean;

	toastMessage: string | null;
};

const initialState: UIState = {
	sidebarOpen: true,

	loading: false,

	dialogOpen: false,

	toastMessage: null,
};

const uiSlice = createSlice({
	name: "ui",

	initialState,

	reducers: {
		setSidebarOpen: (
			state,
			action: PayloadAction<boolean>
		) => {
			state.sidebarOpen =
				action.payload;
		},

		setLoading: (
			state,
			action: PayloadAction<boolean>
		) => {
			state.loading =
				action.payload;
		},

		setDialogOpen: (
			state,
			action: PayloadAction<boolean>
		) => {
			state.dialogOpen =
				action.payload;
		},

		showToast: (
			state,
			action: PayloadAction<string>
		) => {
			state.toastMessage =
				action.payload;
		},

		clearToast: (
			state
		) => {
			state.toastMessage =
				null;
		},
	},
});

export const {
	setSidebarOpen,
	setLoading,
	setDialogOpen,
	showToast,
	clearToast,
} = uiSlice.actions;

export const uiReducer =
	uiSlice.reducer;