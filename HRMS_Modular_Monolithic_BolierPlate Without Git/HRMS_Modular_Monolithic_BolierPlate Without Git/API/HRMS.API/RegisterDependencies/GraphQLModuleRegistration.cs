using HotChocolate.Execution.Configuration;
using TodoFeature.GraphQL;
using UserFeature.GraphQL;
using AttendanceFeature.GraphQL;
using PayrollFeature.GraphQL;
using ServiceRequestFeature.GraphQL;
using LeaveFeature.GraphQL;

namespace HRMS.API.RegisterDependencies
{
    public static class GraphQLModuleRegistration
    {
        public static IRequestExecutorBuilder AddGraphQLModules(this IRequestExecutorBuilder builder)
        {
            return builder
                .AddTodosGraphQL()
                .AddUsersGraphQL()
                .AddAttendanceGraphQL()
                .AddPayrollGraphQL()
                .AddServiceRequestGraphQL()
                .AddLeaveGraphQL();
        }
    }
}
