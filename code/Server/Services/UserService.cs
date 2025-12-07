using Server.DTOs;
using Server.Models;
using Server.Repositories;

namespace Server.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<UserDto?> GetUserByIdAsync(int id)
    {
        var user = await _userRepository.GetByIdAsync(id);
        if (user == null)
            return null;

        return new UserDto
        {
            Id = user.Id,
            Username = user.Username,
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName,
            PhoneNumber = user.PhoneNumber,
            CreatedAt = user.CreatedAt,
            UpdatedAt = user.UpdatedAt
        };
    }

    public async Task<UserDto?> UpdateProfileAsync(int id, UpdateProfileDto updateProfileDto)
    {
        var user = await _userRepository.GetByIdAsync(id);
        if (user == null)
            return null;

        // Check if email is being changed and if it's already taken
        if (!string.IsNullOrEmpty(updateProfileDto.Email) && 
            updateProfileDto.Email != user.Email)
        {
            var existingUser = await _userRepository.GetByEmailAsync(updateProfileDto.Email);
            if (existingUser != null && existingUser.Id != id)
            {
                throw new InvalidOperationException("Email is already taken by another user.");
            }
        }

        // Update user properties
        if (!string.IsNullOrEmpty(updateProfileDto.FirstName))
            user.FirstName = updateProfileDto.FirstName;

        if (!string.IsNullOrEmpty(updateProfileDto.LastName))
            user.LastName = updateProfileDto.LastName;

        if (!string.IsNullOrEmpty(updateProfileDto.Email))
            user.Email = updateProfileDto.Email;

        if (updateProfileDto.PhoneNumber != null)
            user.PhoneNumber = updateProfileDto.PhoneNumber;

        var updatedUser = await _userRepository.UpdateAsync(user);

        return new UserDto
        {
            Id = updatedUser.Id,
            Username = updatedUser.Username,
            Email = updatedUser.Email,
            FirstName = updatedUser.FirstName,
            LastName = updatedUser.LastName,
            PhoneNumber = updatedUser.PhoneNumber,
            CreatedAt = updatedUser.CreatedAt,
            UpdatedAt = updatedUser.UpdatedAt
        };
    }
}

