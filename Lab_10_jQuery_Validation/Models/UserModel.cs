using System.ComponentModel.DataAnnotations;


namespace Lab_10_jQuery_Validation.Models
    {
        public class UserModel
        {
        public string Username { get; set; }
        public string Email { get; set; }

        public string Password { get; set; }

        public string ConfirmPassword { get; set; }
        }
    }


