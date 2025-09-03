using System.ComponentModel.DataAnnotations;


namespace Lab_10_jQuery_Validation.Models
{
    public class UserModel
    {
        public required string Username { get; set; }
        public required string Email { get; set; }

        public required string Password { get; set; }

        public required string ConfirmPassword { get; set; }
    }
}