from django.db import models

class Appointment(models.Model):
    """Appointment model for storing patient appointment requests"""
    SERVICE_CHOICES = [
        ('Normal Vaginal Delivery', 'Normal Vaginal Delivery'),
        ('Ultrasound Services ', 'Ultrasound Services'),
        ('Abdominal Ultrasound Services ', 'Abdominal Ultrasound Services'),
        ('Pelvic Ultrasound Services', 'Pelvic Ultrasound Services'),
        ('TVS Ultrasound', 'TVS Ultrasound'),
    
    ]
    
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    service = models.CharField(max_length=50, choices=SERVICE_CHOICES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_processed = models.BooleanField(default=False)
    notes = models.TextField(blank=True, null=True, help_text="Admin notes about this appointment")
    
    def __str__(self):
        return f"Appointment by {self.name} for {self.get_service_display()}"
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Appointment"
        verbose_name_plural = "Appointments"