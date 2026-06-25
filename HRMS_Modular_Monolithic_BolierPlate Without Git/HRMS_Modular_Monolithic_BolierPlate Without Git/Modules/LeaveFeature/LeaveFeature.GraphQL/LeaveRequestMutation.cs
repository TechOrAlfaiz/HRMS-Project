using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using LeaveFeature.Application.DTO;

namespace LeaveFeature.GraphQL
{
    [ExtendObjectType(typeof(Mutation))]
    public class LeaveRequestMutation
    {
        public LeaveRequestMutation()
        { }

        [GraphQLName("applyLeave")]
        public async Task<BaseResponse<ApplyLeaveResponse>> ApplyLeaveAsync(ApplyLeaveRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("updateLeaveStatus")]
        public async Task<BaseResponse<UpdateLeaveStatusResponse>> UpdateLeaveStatusAsync(UpdateLeaveStatusRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
