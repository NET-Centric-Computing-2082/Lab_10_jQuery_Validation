using Lab_10_jQuery_Validation.Models;
using Microsoft.AspNetCore.Mvc;

namespace Lab_10_jQuery_Validation.Controllers
{
    public class RegistrationController : Controller
    {
        [HttpGet]
        public IActionResult Index()
        {
            return View();
        }
        [HttpPost]
        public IActionResult Index(UserModel model)
        {
            if (ModelState.IsValid)
            {
                ViewBag.Message = "Registration successful!";
            }
            return View(model);
        }





    }
}
