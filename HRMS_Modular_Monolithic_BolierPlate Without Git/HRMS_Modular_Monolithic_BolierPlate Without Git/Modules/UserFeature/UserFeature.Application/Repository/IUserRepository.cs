using HRMS.Core.Postgres.Repositories;
using UserFeature.Domain;

namespace UserFeature.Application.Repository
{
    public interface IUserRepository : IPostgresRepository<User>
    {
        Task<User?> GetUserByEmailAsync(string email);
    }
}
