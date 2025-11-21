namespace ECommerce.DTOs
{
    public class ChatMessageDto
    {
        public string User { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public int SessionId { get; set; }
        public DateTime Timestamp { get; set; }
    }
}
