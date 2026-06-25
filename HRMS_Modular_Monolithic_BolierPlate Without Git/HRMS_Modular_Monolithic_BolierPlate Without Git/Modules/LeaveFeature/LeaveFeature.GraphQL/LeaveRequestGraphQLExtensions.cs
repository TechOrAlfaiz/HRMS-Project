using HotChocolate.Execution.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace LeaveFeature.GraphQL
{
    public static class LeaveRequestGraphQLExtensions
    {
        public static IRequestExecutorBuilder AddLeaveGraphQL(this IRequestExecutorBuilder builder)
        {
            return builder
                .AddTypeExtension<LeaveRequestMutation>()
                .AddTypeExtension<LeaveRequestQuery>();
        }
    }
}
