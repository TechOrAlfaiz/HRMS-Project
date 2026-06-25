using System.Security.Claims;

namespace HRMS.Shared.Application.Services
{
    public interface IJwtTokenGenerator
    {
        string GenerateAccessToken(string userId, string email, string name, string role);
        string GenerateRefreshToken();
    }
}
