export interface UserItem {
	userId: string;
	email: string;
	name: string;
	role: string;
	department?: string;
	designation?: string;
	salary: number;
	status: string;
	createdOn?: string;
	profilePicture?: string;
}

export interface UserFormValues {
	email: string;
	name: string;
	role: string;
	password?: string;
	department?: string;
	designation?: string;
	salary: number;
	status: string;
}
