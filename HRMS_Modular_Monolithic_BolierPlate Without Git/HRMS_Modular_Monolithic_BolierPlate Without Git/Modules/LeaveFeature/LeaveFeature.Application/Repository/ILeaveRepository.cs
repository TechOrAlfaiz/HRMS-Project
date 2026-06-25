using HRMS.Core.Postgres.Repositories;
using LeaveFeature.Application.DTO;
using LeaveFeature.Domain;

namespace LeaveFeature.Application.Repository
{
    public interface ILeaveRequestRepository : IPostgresRepository<LeaveRequest>
    {
        Task<(IEnumerable<LeaveRequest> result, int count)> GetLeaveHistoryWithCountAsync(GetLeaveHistoryRequest request);
        Task<LeaveRequest?> GetLeaveRequestAsync(string requestId);
    }

    public interface ILeaveBalanceRepository : IPostgresRepository<LeaveBalance>
    {
        Task<LeaveBalance?> GetLeaveBalanceByUserIdAsync(string userId);
    }
}
