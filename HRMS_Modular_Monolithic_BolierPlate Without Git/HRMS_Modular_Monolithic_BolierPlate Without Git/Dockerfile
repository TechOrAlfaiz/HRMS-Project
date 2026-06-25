FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build-env
WORKDIR /app

# Copy slnx/csproj files and restore
COPY ["HRMSBoilerPlate.slnx", "./"]
COPY ["API/HRMS.API/HRMS.API.csproj", "API/HRMS.API/"]
COPY ["Modules/AttendanceFeature/AttendanceFeature.csproj", "Modules/AttendanceFeature/"]
COPY ["Modules/AuthFeature/AuthFeature.csproj", "Modules/AuthFeature/"]
COPY ["Modules/LeaveFeature/LeaveFeature.csproj", "Modules/LeaveFeature/"]
COPY ["Modules/PayrollFeature/PayrollFeature.csproj", "Modules/PayrollFeature/"]
COPY ["Modules/RecruitmentFeature/RecruitmentFeature.csproj", "Modules/RecruitmentFeature/"]
COPY ["Modules/UserManagementFeature/UserManagementFeature.csproj", "Modules/UserManagementFeature/"]
COPY ["Shared/HRMS.Core/HRMS.Core.csproj", "Shared/HRMS.Core/"]
COPY ["Shared/HRMS.Shared/HRMS.Shared.csproj", "Shared/HRMS.Shared/"]

RUN dotnet restore "API/HRMS.API/HRMS.API.csproj"

# Copy the rest of the code
COPY . ./

# Publish
WORKDIR /app/API/HRMS.API
RUN dotnet publish -c Release -o out

# Build runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build-env /app/API/HRMS.API/out .

# Expose port
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "HRMS.API.dll"]
