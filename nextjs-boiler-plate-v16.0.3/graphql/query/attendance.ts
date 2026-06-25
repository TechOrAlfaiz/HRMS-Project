import { gql } from "@apollo/client";

export const GET_ATTENDANCE_HISTORY = gql`
	query GetAttendanceHistory($request: GetAttendanceRequestInput!) {
		getAttendanceHistory(request: $request) {
			success
			message
			statusCode
			data {
				records {
					attendanceId
					userId
					userName
					clockIn
					clockOut
					workingHours
					status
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
