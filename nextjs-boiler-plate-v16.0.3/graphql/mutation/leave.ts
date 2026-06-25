import { gql } from "@apollo/client";

export const APPLY_LEAVE = gql`
	mutation ApplyLeave($request: ApplyLeaveRequestInput!) {
		applyLeave(request: $request) {
			success
			message
			statusCode
			data {
				requestId
			}
		}
	}
`;

export const UPDATE_LEAVE_STATUS = gql`
	mutation UpdateLeaveStatus($request: UpdateLeaveStatusRequestInput!) {
		updateLeaveStatus(request: $request) {
			success
			message
			statusCode
			data {
				requestId
			}
		}
	}
`;
