using HRMS.Core.Postgres.Common;

namespace UserFeature.Domain
{
    public class User : BaseEntity
    {
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Role { get; set; } = "employee"; // admin, hr, manager, employee
        public string? Department { get; set; }
        public string? Designation { get; set; }
        public string Status { get; set; } = "active"; // active, inactive
        public double Salary { get; set; }
    }
}
