from django.shortcuts import render, redirect
from django.contrib import messages
from django.core.mail import send_mail, EmailMultiAlternatives
from django.conf import settings
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.http import JsonResponse
from .models import Appointment

def home(request):
    """Render the home page"""
    return render(request, 'index.html')

def book_appointment(request):
    """Handle appointment booking form submission"""
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        phone = request.POST.get('phone')
        service = request.POST.get('service')
        message_text = request.POST.get('message')
        
        # Get service display name
        service_choices = dict(Appointment.SERVICE_CHOICES)
        service_display = service_choices.get(service, service)
        
        try:
            # Save to database
            appointment = Appointment.objects.create(
                name=name,
                email=email,
                phone=phone,
                service=service,
                message=message_text,
                is_processed=False
            )
            
            # Send admin notification email
            admin_subject = f'New Appointment: {name} for {service_display}'
            admin_message = f"""
            New appointment request details:
            
            Name: {name}
            Email: {email}
            Phone: {phone}
            Service: {service_display}
            Message: {message_text}
            
            This appointment was submitted on {appointment.created_at.strftime('%Y-%m-%d %H:%M:%S')}
            """
            
            try:
                # Try sending email with detailed error capturing
                send_mail(
                    subject=admin_subject,
                    message=admin_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.ADMIN_EMAIL],
                    fail_silently=False,
                )
                
                # Send confirmation to patient
                patient_subject = 'Your Appointment Request - Azra Maternity clinic'
                patient_message = f"""
                Dear {name},
                
                Thank you for booking an appointment with Azra Maternity clinic. We have received your request for {service_display}.
                
                Our team will review your request and contact you shortly to confirm the appointment details.
                
                Your appointment details:
                Service: {service_display}
                Message: {message_text}
                
                If you have any questions, please contact us at Azramaternityclinic@gmail.com or call +315-5492690.
                
                Best regards,
                Azra Maternity clinic Team
                """
                
                send_mail(
                    subject=patient_subject,
                    message=patient_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[email],
                    fail_silently=False,
                )
                
                # Success message
                messages.success(request, 'Your appointment has been booked successfully! We will contact you shortly.')
            
            except Exception as email_error:
                # Specific error for email sending
                print(f"Email error: {str(email_error)}")
                messages.warning(request, 'Your appointment was saved but email notification failed. We will still contact you soon.')
                
            return redirect('home')
            
        except Exception as e:
            # General error handling
            print(f"Appointment creation error: {str(e)}")
            messages.error(request, 'There was an error booking your appointment. Please try again.')
    
    return render(request, 'index.html')