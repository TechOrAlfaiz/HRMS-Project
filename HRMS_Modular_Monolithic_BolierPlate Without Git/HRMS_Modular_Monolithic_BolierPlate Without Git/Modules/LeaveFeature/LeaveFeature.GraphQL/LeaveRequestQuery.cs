using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using LeaveFeature.Application.DTO;

namespace LeaveFeature.GraphQL
{
    [ExtendObjectType(typeof(Query))]
    public class LeaveRequestQuery
    {
        public LeaveRequestQuery()
        { }

        [GraphQLName("getLeaveHistory")]
        public async Task<BaseResponsePagination<GetLeaveHistoryResponse>> GetLeaveHistoryAsync(GetLeaveHistoryRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("getLeaveBalance")]
        public async Task<BaseResponse<GetLeaveBalanceResponse>> GetLeaveBalanceAsync(GetLeaveBalanceRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
