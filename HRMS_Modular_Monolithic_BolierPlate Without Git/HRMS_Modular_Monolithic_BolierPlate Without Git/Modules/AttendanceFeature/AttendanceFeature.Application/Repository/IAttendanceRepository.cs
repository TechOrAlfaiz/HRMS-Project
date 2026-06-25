using HRMS.Core.Postgres.Repositories;
using AttendanceFeature.Domain;

namespace AttendanceFeature.Application.Repository
{
    public interface IAttendanceRepository : IPostgresRepository<Attendance>
    {
        Task<Attendance?> GetActiveAttendanceAsync(string userId);
    }
}
