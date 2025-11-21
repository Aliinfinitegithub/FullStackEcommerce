using Microsoft.AspNetCore.Identity;
using System.Collections.Generic;

namespace ECommerce.Models
{
    public class User : IdentityUser<int>
    {
        public string FullName { get; set; } = string.Empty;

        // Navigation properties
        public ICollection<Order> Orders { get; set; } = new List<Order>();
        public ICollection<Cart> Carts { get; set; } = new List<Cart>();
        public ICollection<Review> Reviews { get; set; } = new List<Review>();
    }
}
