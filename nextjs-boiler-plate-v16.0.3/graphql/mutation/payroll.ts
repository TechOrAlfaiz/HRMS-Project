import { gql } from "@apollo/client";

export const PROCESS_PAYROLL = gql`
	mutation ProcessPayroll($request: ProcessPayrollRequestInput!) {
		processPayroll(request: $request) {
			success
			message
			statusCode
			data {
				payrollId
			}
		}
	}
`;
