using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using PayrollFeature.Application.DTO;

namespace PayrollFeature.GraphQL
{
    [ExtendObjectType(typeof(Mutation))]
    public class PayrollMutation
    {
        public PayrollMutation()
        { }

        [GraphQLName("processPayroll")]
        public async Task<BaseResponse<ProcessPayrollResponse>> ProcessPayrollAsync(ProcessPayrollRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
