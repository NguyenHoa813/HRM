using Server.DTOs;

namespace Server.Services;

public interface IUserService
{
    Task<UserDto?> GetUserByIdAsync(int id);
    Task<UserDto?> UpdateProfileAsync(int id, UpdateProfileDto updateProfileDto);
}

