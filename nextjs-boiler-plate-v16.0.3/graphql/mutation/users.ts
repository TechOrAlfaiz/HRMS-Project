import { gql } from "@apollo/client";

export const CREATE_USER = gql`
	mutation CreateUser($request: CreateUserRequestInput!) {
		createUser(request: $request) {
			success
			message
			statusCode
			data {
				userId
			}
		}
	}
`;

export const UPDATE_USER = gql`
	mutation UpdateUser($request: UpdateUserRequestInput!) {
		updateUser(request: $request) {
			success
			message
			statusCode
			data {
				userId
			}
		}
	}
`;

export const DELETE_USER = gql`
	mutation DeleteUser($request: DeleteUserRequestInput!) {
		deleteUser(request: $request) {
			success
			message
			statusCode
			data {
				userId
			}
		}
	}
`;
