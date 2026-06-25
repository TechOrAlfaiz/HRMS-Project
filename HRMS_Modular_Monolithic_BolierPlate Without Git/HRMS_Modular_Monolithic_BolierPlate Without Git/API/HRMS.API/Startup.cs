using HRMS.Core.Postgres;
using HRMS.API.Extensions;
using HRMS.API.RegisterDependencies;
using HRMS.Shared.Infrastructure.Extensions;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Net;
using System.Reflection;
using System.Text.Json.Serialization;
using TodoFeature.Application.DTO;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using UserFeature.Domain;

namespace HRMS.API
{
    public class NoCacheFilter : IActionFilter
    {
        public void OnActionExecuted(ActionExecutedContext context)
        {
            //we return in case of WebSockets
            if (!context.HttpContext.WebSockets.IsWebSocketRequest)
            {
                context.HttpContext.Response.Headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0";
                context.HttpContext.Response.Headers["Pragma"] = "no-cache";
                context.HttpContext.Response.Headers["Expires"] = "-1";
            }
        }

        public void OnActionExecuting(ActionExecutingContext context)
        { }
    }

    public class Startup
    {
        public void Configure(WebApplication app, IWebHostEnvironment env, IConfiguration configuration)
        {
            app.UseForwardedHeaders();

            // app.UseHttpsRedirection();

            app.UseStaticFiles();

            try
            {
                app.EnsurePostgresDbIsCreated();
                Console.WriteLine("PostgreSQL database initialized successfully");
                SeedDatabase(app);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error initializing PostgreSQL database: {ex.Message}");
            }

            app.UseRouting();
            app.UseRequestTimeouts();
            app.UseCors();
            app.AddMiddleware();
            app.UseAuthentication();
            app.UseAuthorization();

            app.Use(async (context, next) =>
            {
                var authHeader = context.Request.Headers["Authorization"].ToString();
                if (!string.IsNullOrEmpty(authHeader) && authHeader.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
                {
                    context.Items["AuthToken"] = authHeader.Substring(7).Trim();
                }
                await next();
            });

            app.Use(async (context, next) =>
            {
                context.Response.Headers.CacheControl = "no-store, no-cache, must-revalidate, max-age=0";
                context.Response.Headers.Pragma = "no-cache";
                context.Response.Headers.Expires = "-1";
                await next();
            });

            bool enableGraphQLTool = configuration.GetValue<bool>("GraphQL:Tool:Enable", env.IsDevelopment());

            app.MapControllers();
            app.MapGraphQL()
                .WithOptions(options =>
                {
                    options.Tool.Enable = enableGraphQLTool;
                });

            //app.UseVoyager(new VoyagerOptions
            //{
            //    Path = "/voyager",
            //});
        }

        private void SeedDatabase(WebApplication app)
        {
            using var scope = app.Services.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<HRMS.Core.Postgres.Data.PostgresDbContext>();
            var passwordHasher = scope.ServiceProvider.GetRequiredService<HRMS.Shared.Application.Services.IPasswordHasher>();

            var users = context.Set<User>();
            if (!users.Any())
            {
                var admin = new User
                {
                    Id = Guid.NewGuid().ToString(),
                    Email = "admin@example.com",
                    Name = "Admin User",
                    PasswordHash = passwordHasher.HashPassword("Admin123!"),
                    Role = "admin",
                    Department = "Administration",
                    Designation = "System Administrator",
                    Status = "active",
                    Salary = 150000,
                    CreatedOn = DateTime.UtcNow,
                    CreatedByUserId = "System",
                    CreatedByUserName = "System",
                    ModifiedOn = DateTime.UtcNow,
                    ModifiedByUserId = "System",
                    ModifiedByUserName = "System"
                };

                var employee = new User
                {
                    Id = Guid.NewGuid().ToString(),
                    Email = "employee@example.com",
                    Name = "John Doe",
                    PasswordHash = passwordHasher.HashPassword("Employee123!"),
                    Role = "employee",
                    Department = "Engineering",
                    Designation = "Software Engineer",
                    Status = "active",
                    Salary = 85000,
                    CreatedOn = DateTime.UtcNow,
                    CreatedByUserId = "System",
                    CreatedByUserName = "System",
                    ModifiedOn = DateTime.UtcNow,
                    ModifiedByUserId = "System",
                    ModifiedByUserName = "System"
                };

                users.Add(admin);
                users.Add(employee);
                context.SaveChanges();
                Console.WriteLine("Successfully seeded admin (admin@example.com / Admin123!) and employee (employee@example.com / Employee123!) users.");
            }

            var leaveBalances = context.Set<LeaveFeature.Domain.LeaveBalance>();
            if (!leaveBalances.Any() && users.Any())
            {
                foreach (var user in users.ToList())
                {
                    leaveBalances.Add(new LeaveFeature.Domain.LeaveBalance
                    {
                        Id = Guid.NewGuid().ToString(),
                        UserId = user.Id,
                        AvailableDays = 15,
                        UsedDays = 0,
                        PendingDays = 0,
                        CreatedOn = DateTime.UtcNow,
                        CreatedByUserId = "System",
                        CreatedByUserName = "System",
                        ModifiedOn = DateTime.UtcNow,
                        ModifiedByUserId = "System",
                        ModifiedByUserName = "System"
                    });
                }
                context.SaveChanges();
                Console.WriteLine("Successfully seeded default leave balances (15 available days) for all users.");
            }
        }

        public void ConfigureServices(IServiceCollection services, IConfiguration configuration)
        {
            services.Configure<ForwardedHeadersOptions>(options =>
            {
                options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
                // Replace with your actual reverse proxy / load balancer IP. For Azure App Gateway
                // or Front Door, add their published egress ranges to KnownNetworks instead of a
                // single IP: options.KnownNetworks.Add(new IPNetwork(IPAddress.Parse("10.0.0.0"), 8));
                options.KnownProxies.Add(IPAddress.Parse("10.0.0.1"));
            });

            services.AddControllers()
                   .AddJsonOptions(options =>
                   {
                       options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
                   });

            services.AddEndpointsApiExplorer();

            var jwtConfig = configuration.GetSection("JWT");
            var key = jwtConfig["Key"];
            var issuer = jwtConfig["Issuer"];

            if (!string.IsNullOrEmpty(key))
            {
                services.AddAuthentication(options =>
                {
                    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
                })
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = false,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,
                        ValidIssuer = issuer,
                        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
                        ClockSkew = TimeSpan.Zero
                    };
                });
            }

            // Register IHttpClientFactory for proper HttpClient management This prevents socket
            // exhaustion and memory leaks from creating new HttpClient instances
            services.AddHttpClient();

            services.AddInjectionApplication(configuration, [
                typeof(CreateTodoHandler).Assembly,
                typeof(UserFeature.Application.DTO.CreateUserHandler).Assembly,
                typeof(AttendanceFeature.Application.DTO.ClockInHandler).Assembly,
                typeof(PayrollFeature.Application.DTO.ProcessPayrollHandler).Assembly,
                typeof(ServiceRequestFeature.Application.DTO.CreateServiceRequestHandler).Assembly,
                typeof(LeaveFeature.Application.DTO.ApplyLeaveHandler).Assembly
            ]);
            services.AddInjectionPostgres(configuration);
            services.AddModulesDependencyInjection(configuration);

            // Background services are not needed without websocket middleware.

            services.ConfigureApiBehavior();
            services.ConfigureCorsPolicy(configuration);
            services.ConfigureGraphQL(configuration);

            services.AddMemoryCache();
            services.AddMvc(options =>
            {
                options.Filters.Add(new NoCacheFilter());
            });

            //services.AddApiVersioning(config =>
            //{
            //    config.DefaultApiVersion = new ApiVersion(1, 0);
            //    config.AssumeDefaultVersionWhenUnspecified = true;
            //    config.ApiVersionReader = ApiVersionReader.Combine(
            //        new UrlSegmentApiVersionReader(),
            //        new QueryStringApiVersionReader("version"),
            //        new HeaderApiVersionReader("X-Version")
            //    );
            //});
        }
    }
}
