using Microsoft.AspNetCore.Mvc;
using ECommerce.Data;
using ECommerce.DTOs;
using ECommerce.Models;

namespace ECommerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ContactController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> SendMessage(ContactDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var contact = new Contact
            {
                Name = dto.Name,
                Email = dto.Email,
                Message = dto.Message
            };

            _context.Contacts.Add(contact);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Message sent successfully!" });
        }
    }
}
