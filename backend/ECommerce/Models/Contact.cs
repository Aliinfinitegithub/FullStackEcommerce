using System;
using System.ComponentModel.DataAnnotations;

namespace ECommerce.Models
{
    public class Contact
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public required string Name { get; set; }

        [Required]
        [MaxLength(150)]
        public required string Email { get; set; }

        [Required]
        [MaxLength(1000)]
        public required string Message { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
