using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.GraphQL;
using HotChocolate;
using HotChocolate.Types;
using MediatR;
using ServiceRequestFeature.Application.DTO;

namespace ServiceRequestFeature.GraphQL
{
    [ExtendObjectType(typeof(Query))]
    public class ServiceRequestQuery
    {
        public ServiceRequestQuery()
        { }

        [GraphQLName("getAllServiceRequests")]
        public async Task<BaseResponsePagination<GetAllServiceRequestsResponse>> GetAllServiceRequestsAsync(GetAllServiceRequestsRequest request, [Service] IMediator mediator)
        {
            return await mediator.Send(request);
        }
    }
}
