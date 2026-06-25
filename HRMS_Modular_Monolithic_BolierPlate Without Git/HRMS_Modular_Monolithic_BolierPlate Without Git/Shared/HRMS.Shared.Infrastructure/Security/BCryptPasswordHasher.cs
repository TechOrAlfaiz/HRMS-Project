using HRMS.Shared.Application.Services;
using BCryptNet = BCrypt.Net.BCrypt;

namespace HRMS.Shared.Infrastructure.Security
{
    public class BCryptPasswordHasher : IPasswordHasher
    {
        public string HashPassword(string password)
        {
            return BCryptNet.HashPassword(password);
        }

        public bool VerifyPassword(string password, string hashedPassword)
        {
            if (string.IsNullOrEmpty(hashedPassword)) return false;
            return BCryptNet.Verify(password, hashedPassword);
        }
    }
}
