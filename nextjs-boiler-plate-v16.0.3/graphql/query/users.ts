import { gql } from "@apollo/client";

export const GET_ALL_USERS = gql`
	query GetAllUsers($request: GetAllUsersRequestInput!) {
		getAllUsers(request: $request) {
			success
			message
			statusCode
			data {
				users {
					userId
					email
					name
					role
					department
					designation
					salary
					status
					createdOn
					profilePicture
				}
			}
			meta {
				skip
				take
				totalCount
			}
		}
	}
`;
