using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ECommerce.Models
{
    public class ChatMessage
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string User { get; set; } = string.Empty;  // Who sends the message

        [Required]
        public string Message { get; set; } = string.Empty; // Message content

        public DateTime Timestamp { get; set; } = DateTime.UtcNow;

        public int ChatSessionId { get; set; }  // Non-nullable

        [ForeignKey("ChatSessionId")]
        public ChatSession? ChatSession { get; set; }
    }
  
}
