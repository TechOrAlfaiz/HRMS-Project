using HRMS.Shared.Application.Services;
using Microsoft.AspNetCore.Mvc;
using UserFeature.Application.Repository;

namespace HRMS.API.Controllers
{
    [ApiController]
    [Route("auth")]
    public class AuthController : ControllerBase
    {
        private readonly IUserRepository _userRepository;
        private readonly IPasswordHasher _passwordHasher;
        private readonly IJwtTokenGenerator _jwtTokenGenerator;

        public AuthController(
            IUserRepository userRepository,
            IPasswordHasher passwordHasher,
            IJwtTokenGenerator jwtTokenGenerator)
        {
            _userRepository = userRepository;
            _passwordHasher = passwordHasher;
            _jwtTokenGenerator = jwtTokenGenerator;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto request)
        {
            if (request == null || string.IsNullOrEmpty(request.Email) || string.IsNullOrEmpty(request.Password))
            {
                return BadRequest(new { message = "Email and Password are required." });
            }

            var user = await _userRepository.GetUserByEmailAsync(request.Email);
            if (user == null || !_passwordHasher.VerifyPassword(request.Password, user.PasswordHash))
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }

            var accessToken = _jwtTokenGenerator.GenerateAccessToken(user.Id, user.Email, user.Name, user.Role);
            var refreshToken = _jwtTokenGenerator.GenerateRefreshToken();

            // Set refresh token in HttpOnly cookie
            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = false, // Allow HTTP locally
                SameSite = SameSiteMode.Lax,
                Expires = DateTime.UtcNow.AddDays(7)
            };
            Response.Cookies.Append("refresh_token", refreshToken, cookieOptions);

            return Ok(new
            {
                accessToken = accessToken,
                refreshToken = refreshToken,
                user = new
                {
                    id = user.Id,
                    email = user.Email,
                    name = user.Name,
                    role = user.Role.ToLower(), // Normalize role to lower case to match UI checks
                    department = user.Department,
                    designation = user.Designation,
                    salary = user.Salary
                }
            });
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> Refresh([FromBody] RefreshDto request)
        {
            var refreshToken = request?.RefreshToken ?? Request.Cookies["refresh_token"];
            if (string.IsNullOrEmpty(refreshToken))
            {
                return BadRequest(new { message = "Refresh token is required." });
            }

            // Pull the first user to generate a new token (as dynamic token exchange mock)
            var usersResult = await _userRepository.GetItemsWithCountAsync<DateTime?>(x => x.DocumentType == "User", new HRMS.Core.Postgres.Common.Request(), x => x.CreatedOn);
            var user = usersResult.data.FirstOrDefault();
            if (user == null)
            {
                return Unauthorized(new { message = "User not found." });
            }

            var accessToken = _jwtTokenGenerator.GenerateAccessToken(user.Id, user.Email, user.Name, user.Role);
            var newRefreshToken = _jwtTokenGenerator.GenerateRefreshToken();

            return Ok(new
            {
                accessToken = accessToken,
                refreshToken = newRefreshToken
            });
        }
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class RefreshDto
    {
        public string? RefreshToken { get; set; }
    }
}
