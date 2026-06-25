import { gql } from "@apollo/client";

export const GET_LEAVE_BALANCE = gql`
	query GetLeaveBalance($request: GetLeaveBalanceRequestInput!) {
		getLeaveBalance(request: $request) {
			success
			message
			statusCode
			data {
				userId
				availableDays
				usedDays
				pendingDays
			}
		}
	}
`;

export const GET_LEAVE_HISTORY = gql`
	query GetLeaveHistory($request: GetLeaveHistoryRequestInput!) {
		getLeaveHistory(request: $request) {
			success
			message
			statusCode
			data {
				records {
					requestId
					userId
					userName
					startDate
					endDate
					leaveType
					reason
					status
					createdOn
				}
			}
		}
	}
`;
