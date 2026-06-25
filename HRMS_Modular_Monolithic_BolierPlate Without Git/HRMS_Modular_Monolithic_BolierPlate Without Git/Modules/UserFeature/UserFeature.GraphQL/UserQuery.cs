using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using UserFeature.Application.DTO;

namespace UserFeature.GraphQL
{
    [ExtendObjectType(typeof(Query))]
    public class UserQuery
    {
        public UserQuery()
        { }

        [GraphQLName("getAllUsers")]
        public async Task<BaseResponsePagination<GetAllUsersResponse>> GetAllUsersAsync(GetAllUsersRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
