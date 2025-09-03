using Lab_10_jQuery_Validation.Models;
using Microsoft.AspNetCore.Mvc;

namespace Lab_10_jQuery_Validation.Controllers
{
    public class RegistrationController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Register(RegistrationModel model)
        {
            if (ModelState.IsValid)
            {
                // In a real application, you would save to database here
                return Json(new { success = true, message = "Registration successful!" });
            }

            return Json(new { success = false, message = "Validation failed" });
        }
    }
}
