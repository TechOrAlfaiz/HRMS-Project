using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using UserFeature.Application.DTO;

namespace UserFeature.GraphQL
{
    [ExtendObjectType(typeof(Mutation))]
    public class UserMutation
    {
        public UserMutation()
        { }

        [GraphQLName("createUser")]
        public async Task<BaseResponse<CreateUserResponse>> CreateUserAsync(CreateUserRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("updateUser")]
        public async Task<BaseResponse<UpdateUserResponse>> UpdateUserAsync(UpdateUserRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("deleteUser")]
        public async Task<BaseResponse<DeleteUserResponse>> DeleteUserAsync(DeleteUserRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("loginUser")]
        public async Task<BaseResponse<LoginResponse>> LoginUserAsync(LoginRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
