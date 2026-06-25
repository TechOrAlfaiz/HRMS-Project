using HRMS.Core.Postgres.Data;
using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.Services;
using MediatR;
using Microsoft.EntityFrameworkCore;
using UserFeature.Domain;

namespace UserFeature.Application.DTO
{
    public class LoginHandler : IRequestHandler<LoginRequest, BaseResponse<LoginResponse>>
    {
        private readonly PostgresDbContext _context;
        private readonly IPasswordHasher _passwordHasher;
        private readonly IJwtTokenGenerator _jwtTokenGenerator;

        public LoginHandler(PostgresDbContext context, IPasswordHasher passwordHasher, IJwtTokenGenerator jwtTokenGenerator)
        {
            _context = context;
            _passwordHasher = passwordHasher;
            _jwtTokenGenerator = jwtTokenGenerator;
        }

        public async Task<BaseResponse<LoginResponse>> Handle(LoginRequest request, CancellationToken cancellationToken)
        {
            var response = new BaseResponse<LoginResponse>();

            if (request.RequestParam == null)
            {
                response.Success = false;
                response.Message = "Request parameter is null";
                return response;
            }

            var user = await _context.Set<User>().FirstOrDefaultAsync(u => u.Email == request.RequestParam.Email, cancellationToken);

            if (user == null || !_passwordHasher.VerifyPassword(request.RequestParam.Password, user.PasswordHash))
            {
                response.Success = false;
                response.Message = "Invalid email or password";
                return response;
            }

            var token = _jwtTokenGenerator.GenerateAccessToken(user.Id, user.Email, user.Name, user.Role);

            response.Success = true;
            response.Data = new LoginResponse
            {
                Token = token,
                User = new UserDto
                {
                    Id = user.Id,
                    Email = user.Email,
                    Name = user.Name,
                    Role = user.Role,
                    Department = user.Department,
                    Designation = user.Designation
                }
            };

            return response;
        }
    }
}
