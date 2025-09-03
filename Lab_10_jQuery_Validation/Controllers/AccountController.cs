using Microsoft.AspNetCore.Mvc;
using saurabh.Models;

namespace saurabh.Controllers
{
    public class AccountController : Controller
    {
        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Register(RegistrationModel model)
        {
            if (ModelState.IsValid)
            {
                ViewBag.Message = "Registration Successful!";
                return View();
            }

            return View(model);
        }
    }
}
