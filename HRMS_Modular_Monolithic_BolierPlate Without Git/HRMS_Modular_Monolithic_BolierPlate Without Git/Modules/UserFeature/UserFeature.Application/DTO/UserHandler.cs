using AutoMapper;
using HRMS.Core.Postgres.Helper;
using HRMS.Core.Telemetry.Exceptions;
using HRMS.Shared.Application.Constants;
using HRMS.Shared.Application.DTOs;
using HRMS.Shared.Application.Services;
using MediatR;
using Microsoft.AspNetCore.Http;
using UserFeature.Application.Repository;
using UserFeature.Domain;

namespace UserFeature.Application.DTO
{
    public class CreateUserHandler : IRequestHandler<CreateUserRequest, BaseResponse<CreateUserResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IUserRepository _userRepository;
        private readonly IPasswordHasher _passwordHasher;

        public CreateUserHandler(IMapper mapper, IUserRepository userRepository, IPasswordHasher passwordHasher)
        {
            _mapper = mapper;
            _userRepository = userRepository;
            _passwordHasher = passwordHasher;
        }

        public async Task<BaseResponse<CreateUserResponse>> Handle(CreateUserRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var existing = await _userRepository.GetUserByEmailAsync(request.RequestParam.Email);
            if (existing != null)
                throw new BadRequestException("User with this email already exists.");

            var response = new BaseResponse<CreateUserResponse>();
            var user = _mapper.Map<User>(request.RequestParam);
            user.PasswordHash = _passwordHasher.HashPassword(request.RequestParam.Password);
            user = await _userRepository.AddItemAsync(user);

            if (user != null)
            {
                response.Data = new CreateUserResponse { UserId = user.Id };
                response.StatusCode = StatusCodes.Status200OK;
                response.Message = string.Format(Messaging.Insert, nameof(User));
                response.Success = true;
            }

            return response;
        }
    }

    public sealed class GetAllUsersHandler : IRequestHandler<GetAllUsersRequest, BaseResponsePagination<GetAllUsersResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IUserRepository _userRepository;

        public GetAllUsersHandler(IUserRepository userRepository, IMapper mapper)
        {
            _mapper = mapper;
            _userRepository = userRepository;
        }

        public async Task<BaseResponsePagination<GetAllUsersResponse>> Handle(GetAllUsersRequest request, CancellationToken cancellationToken)
        {
            if (request == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var response = new BaseResponsePagination<GetAllUsersResponse>();
            System.Linq.Expressions.Expression<Func<User, bool>> filter = x => x.DocumentType == nameof(User);

            if (request.RequestParam != null)
            {
                var userReq = request.RequestParam;
                if (!string.IsNullOrEmpty(userReq.UserId))
                    filter = filter.And(x => x.Id == userReq.UserId);

                if (!string.IsNullOrEmpty(userReq.Email))
                    filter = filter.And(x => x.Email.ToLower() == userReq.Email.ToLower());

                if (!string.IsNullOrEmpty(userReq.Role))
                    filter = filter.And(x => x.Role == userReq.Role);

                if (!string.IsNullOrEmpty(userReq.Department))
                    filter = filter.And(x => x.Department == userReq.Department);

                if (!string.IsNullOrEmpty(userReq.Keyword))
                {
                    var keyword = userReq.Keyword.ToLower().Trim();
                    System.Linq.Expressions.Expression<Func<User, bool>> keywordFilter = n => false;

                    System.Linq.Expressions.Expression<Func<User, bool>> name = a => a.Name != null && a.Name.ToLower().Contains(keyword);
                    System.Linq.Expressions.Expression<Func<User, bool>> email = a => a.Email != null && a.Email.ToLower().Contains(keyword);

                    keywordFilter = keywordFilter.Or(name).Or(email);
                    filter = filter.And(keywordFilter);
                }
            }

            var orderBy = request.OrderByCriteria != null ? SortField(request) : (System.Linq.Expressions.Expression<Func<User, DateTime?>>)(x => x.CreatedOn);
            (var users, int count) = await _userRepository.GetItemsWithCountAsync(filter, request, orderBy);

            if (users != null && users.Any())
            {
                var data = _mapper.Map<IReadOnlyList<User>, IReadOnlyList<GetAllUsersItem>>(users.ToList());
                response.Data = new GetAllUsersResponse { Users = data.ToList() };

                if (request.PageCriteria != null && request.PageCriteria.EnablePage)
                {
                    response.Meta = new Meta
                    {
                        Skip = request.PageCriteria.Skip,
                        Take = request.PageCriteria.PageSize,
                        TotalCount = count
                    };
                }
            }

            response.Success = true;
            response.StatusCode = StatusCodes.Status200OK;
            return response;
        }

        private System.Linq.Expressions.Expression<Func<User, DateTime?>> SortField(HRMS.Core.Postgres.Common.Request request)
        {
            return x => x.CreatedOn;
        }
    }

    public sealed class UpdateUserHandler : IRequestHandler<UpdateUserRequest, BaseResponse<UpdateUserResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IUserRepository _userRepository;
        private readonly IPasswordHasher _passwordHasher;

        public UpdateUserHandler(IMapper mapper, IUserRepository userRepository, IPasswordHasher passwordHasher)
        {
            _mapper = mapper;
            _userRepository = userRepository;
            _passwordHasher = passwordHasher;
        }

        public async Task<BaseResponse<UpdateUserResponse>> Handle(UpdateUserRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null || string.IsNullOrEmpty(request.RequestParam.UserId))
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var existing = await _userRepository.GetItemAsync(x => x.Id == request.RequestParam.UserId && x.DocumentType == nameof(User));
            if (existing == null)
                throw new NotFoundException(string.Format(Messaging.NotFound, nameof(User)));

            var user = _mapper.Map<User>(request.RequestParam);
            
            if (!string.IsNullOrEmpty(request.RequestParam.Password))
            {
                user.PasswordHash = _passwordHasher.HashPassword(request.RequestParam.Password);
            }
            else
            {
                user.PasswordHash = existing.PasswordHash;
            }

            user.CreatedOn = existing.CreatedOn;
            user.CreatedByUserId = existing.CreatedByUserId;
            user.CreatedByUserName = existing.CreatedByUserName;

            await _userRepository.UpdateItemAsync(existing.Id, user);

            return new BaseResponse<UpdateUserResponse>
            {
                Data = new UpdateUserResponse { UserId = existing.Id },
                StatusCode = StatusCodes.Status200OK,
                Message = string.Format(Messaging.Update, nameof(User)),
                Success = true
            };
        }
    }

    public sealed class DeleteUserHandler : IRequestHandler<DeleteUserRequest, BaseResponse<DeleteUserResponse>>
    {
        private readonly IUserRepository _userRepository;

        public DeleteUserHandler(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<BaseResponse<DeleteUserResponse>> Handle(DeleteUserRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null || string.IsNullOrEmpty(request.RequestParam.UserId))
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var existing = await _userRepository.GetItemAsync(x => x.Id == request.RequestParam.UserId && x.DocumentType == nameof(User));
            if (existing == null)
                throw new NotFoundException(string.Format(Messaging.NotFound, nameof(User)));

            await _userRepository.DeleteItemAsync(existing.Id);

            return new BaseResponse<DeleteUserResponse>
            {
                Data = new DeleteUserResponse { UserId = existing.Id },
                StatusCode = StatusCodes.Status200OK,
                Message = string.Format(Messaging.Delete, nameof(User)),
                Success = true
            };
        }
    }
}
