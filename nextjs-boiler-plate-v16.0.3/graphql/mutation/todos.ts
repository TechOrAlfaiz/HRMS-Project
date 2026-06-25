import { gql } from "@apollo/client";

export const CREATE_TODO = gql`
	mutation CreateTodo($request: CreateTodoRequestInput!) {
		createTodo(request: $request) {
			success
			message
			statusCode
			data {
				todoId
			}
		}
	}
`;

export const UPDATE_TODO = gql`
	mutation UpdateTodo($request: UpdateTodoRequestInput!) {
		updateTodo(request: $request) {
			success
			message
			statusCode
			data {
				todoId
			}
		}
	}
`;

export const DELETE_TODO = gql`
	mutation DeleteTodo($request: DeleteTodoRequestInput!) {
		deleteTodo(request: $request) {
			success
			message
			statusCode
			data {
				todoId
			}
		}
	}
`;
