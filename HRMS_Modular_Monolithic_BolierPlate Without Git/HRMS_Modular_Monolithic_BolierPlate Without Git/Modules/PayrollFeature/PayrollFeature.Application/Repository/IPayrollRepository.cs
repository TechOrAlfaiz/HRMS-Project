using HRMS.Core.Postgres.Repositories;
using PayrollFeature.Domain;

namespace PayrollFeature.Application.Repository
{
    public interface IPayrollRepository : IPostgresRepository<Payroll>
    {
    }
}
