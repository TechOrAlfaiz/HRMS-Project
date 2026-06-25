import { gql } from "@apollo/client";

export const GET_PAYROLL_HISTORY = gql`
	query GetPayrollHistory($request: GetPayrollRequestInput!) {
		getPayrollHistory(request: $request) {
			success
			message
			statusCode
			data {
				records {
					payrollId
					userId
					userName
					grossPay
					tax
					netPay
					month
					year
					status
					paidOn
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
