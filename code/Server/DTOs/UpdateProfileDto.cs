using System.ComponentModel.DataAnnotations;

namespace Server.DTOs;

public class UpdateProfileDto
{
    [EmailAddress]
    [MaxLength(255)]
    public string? Email { get; set; }

    [MaxLength(100)]
    public string? FirstName { get; set; }

    [MaxLength(100)]
    public string? LastName { get; set; }

    [MaxLength(20)]
    public string? PhoneNumber { get; set; }
}

