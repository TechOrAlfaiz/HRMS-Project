using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using ServiceRequestFeature.Application.DTO;

namespace ServiceRequestFeature.GraphQL
{
    [ExtendObjectType(typeof(Mutation))]
    public class ServiceRequestMutation
    {
        public ServiceRequestMutation()
        { }

        [GraphQLName("createServiceRequest")]
        public async Task<BaseResponse<CreateServiceRequestResponse>> CreateServiceRequestAsync(CreateServiceRequestRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("updateServiceRequest")]
        public async Task<BaseResponse<UpdateServiceRequestResponse>> UpdateServiceRequestAsync(UpdateServiceRequestRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }

        [GraphQLName("deleteServiceRequest")]
        public async Task<BaseResponse<DeleteServiceRequestResponse>> DeleteServiceRequestAsync(DeleteServiceRequestRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
