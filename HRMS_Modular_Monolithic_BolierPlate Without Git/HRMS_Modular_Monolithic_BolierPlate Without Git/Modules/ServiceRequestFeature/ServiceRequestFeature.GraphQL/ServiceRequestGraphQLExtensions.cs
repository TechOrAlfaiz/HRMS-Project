using HotChocolate.Execution.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace ServiceRequestFeature.GraphQL
{
    public static class ServiceRequestGraphQLExtensions
    {
        public static IRequestExecutorBuilder AddServiceRequestGraphQL(this IRequestExecutorBuilder builder)
        {
            return builder
                .AddTypeExtension<ServiceRequestMutation>()
                .AddTypeExtension<ServiceRequestQuery>();
        }
    }
}
