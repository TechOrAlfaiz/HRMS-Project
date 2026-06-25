using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using AttendanceFeature.Application.DTO;

namespace AttendanceFeature.GraphQL
{
    [ExtendObjectType(typeof(Mutation))]
    public class AttendanceMutation
    {
        public AttendanceMutation()
        { }

        [GraphQLName("clockIn")]
        public async Task<BaseResponse<ClockInResponse>> ClockInAsync(ClockInRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("clockOut")]
        public async Task<BaseResponse<ClockOutResponse>> ClockOutAsync(ClockOutRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
