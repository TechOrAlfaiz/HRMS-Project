export type TodoItem = {
	todoId: string;
	title: string;
	description?: string | null;
	dueDate?: string | null;
	isCompleted: boolean;
	userId?: string | null;
};

export type TodoFormValues = {
	title: string;
	description: string;
	dueDate: string;
	isCompleted: boolean;
};

export const emptyTodoForm: TodoFormValues = {
	title: "",
	description: "",
	dueDate: "",
	isCompleted: false,
};
