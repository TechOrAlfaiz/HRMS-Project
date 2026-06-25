import { gql } from "@apollo/client";

export const GET_ALL_TODOS = gql`
	query GetAllTodos($request: GetAllTodosRequestInput!) {
		getAllTodos(request: $request) {
			success
			message
			statusCode
			data {
				todos {
					todoId
					title
					description
					dueDate
					isCompleted
					userId
				}
			}
		}
	}
`;
