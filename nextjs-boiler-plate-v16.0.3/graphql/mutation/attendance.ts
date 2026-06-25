import { gql } from "@apollo/client";

export const CLOCK_IN = gql`
	mutation ClockIn($request: ClockInRequestInput!) {
		clockIn(request: $request) {
			success
			message
			statusCode
			data {
				attendanceId
				clockInTime
			}
		}
	}
`;

export const CLOCK_OUT = gql`
	mutation ClockOut($request: ClockOutRequestInput!) {
		clockOut(request: $request) {
			success
			message
			statusCode
			data {
				attendanceId
				clockOutTime
				workingHours
			}
		}
	}
`;
