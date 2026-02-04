# 🏥 Azra Maternity Home

> **Your Health, Our Priority - Caring for You, Always**

A modern, responsive website for Azra Maternity Home, a comprehensive gynecology and maternity healthcare facility located in Chiniot, Pakistan. This Django-powered web application provides an elegant platform for patients to learn about services, book appointments, and connect with expert medical care.

## ✨ Features

### 🎯 Core Functionality
- **Online Appointment Booking** - Seamless appointment scheduling system with email notifications
- **Service Showcase** - Interactive carousel displaying comprehensive gynecological and maternity services
- **Patient Testimonials** - Real patient reviews and experiences
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **WhatsApp Integration** - Direct chat support for instant communication
- **Contact Information** - Complete clinic details including location, hours, and contact methods

### 🏥 Medical Services Offered
- Normal Vaginal Delivery (Spontaneous & Induced)
- Ultrasound Services
- Abdominal Ultrasound
- Pelvic Ultrasound
- TVS (Transvaginal Sonography) Ultrasound
- 24/7 Emergency Services
- Online Consultation

### 👩‍⚕️ Medical Team
**Dr. Ayesha Amjad**
- MBBS RMP
- UMDC Faisalabad
- SWMO THQ Hospital Lalian
- WMO Yasir Clinic Lalian

## 🛠️ Technology Stack

### Backend
- **Framework**: Django 4.x
- **Database**: SQLite3 (Development)
- **Language**: Python 3.x

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript** - Interactive features
- **Swiper.js** - Touch-enabled sliders
- **Font Awesome** - Icon library
- **Google Fonts** - Poppins typography

### Key Features
- Django ORM for database management
- CSRF protection for secure form submissions
- Email notification system for appointments
- Admin panel for appointment management
- SEO-optimized meta tags and structure

## 📦 Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Virtual environment (recommended)

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/azra-maternity-home.git
cd azra-maternity-home
```

2. **Create and activate virtual environment**
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure environment variables**
```bash
# Create a .env file and add:
SECRET_KEY=your-secret-key
DEBUG=True
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
```

5. **Run migrations**
```bash
python manage.py makemigrations
python manage.py migrate
```

6. **Create superuser (for admin access)**
```bash
python manage.py createsuperuser
```

7. **Collect static files**
```bash
python manage.py collectstatic
```

8. **Run the development server**
```bash
python manage.py runserver
```

9. **Access the application**
- Website: `http://127.0.0.1:8000/`
- Admin Panel: `http://127.0.0.1:8000/admin/`

## 📁 Project Structure

```
clinic/
├── clinic/                 # Main project directory
│   ├── settings.py        # Django settings
│   ├── urls.py            # URL routing
│   └── wsgi.py            # WSGI configuration
├── my2app/                # Main application
│   ├── models.py          # Database models (Appointment)
│   ├── views.py           # View logic
│   ├── admin.py           # Admin configuration
│   └── migrations/        # Database migrations
├── templates/             # HTML templates
│   ├── index.html         # Main landing page
│   └── email.html         # Email template
├── static/                # Static files
│   ├── style.css          # Custom styles
│   ├── script.js          # JavaScript functionality
│   └── assets/            # Images and media
├── media/                 # User-uploaded files
├── manage.py              # Django management script
└── db.sqlite3             # SQLite database
```

## 🎨 Design Highlights

- **Modern UI/UX** - Clean, professional medical website design
- **Smooth Animations** - Page loader, scroll effects, and transitions
- **Interactive Sliders** - Hero carousel and service showcases
- **Glassmorphism Effects** - Modern card designs
- **Accessibility** - ARIA labels and semantic HTML
- **Performance Optimized** - Lazy loading images and optimized assets

## 📧 Contact Information

**Azra Maternity Home**
- 📍 **Address**: Chaudhary House St # 4, Chiniot City Town, Faisalabad Road, Chiniot
- 📞 **Phone**: +92 315-5492690, +92 328-1997914
- 📧 **Email**: Ayeshaa071@gmail.com, Azramaternityclinic@gmail.com
- 🕒 **Hours**: 
  - Monday-Sunday: 9:00 AM - 2:00 PM
  - Saturday: 3:00 PM - 8:00 PM
- 💬 **WhatsApp**: [Chat with us](https://api.whatsapp.com/message/TGS72STBCLX3H1)
- 📱 **Facebook**: [Visit our page](https://www.facebook.com/profile.php?id=61572486797584)

## 🔒 Security Features

- CSRF token protection on all forms
- Secure password hashing
- SQL injection prevention via Django ORM
- XSS protection through template escaping
- Environment variable configuration for sensitive data

## 🚀 Deployment

### For Production Deployment:

1. **Update settings for production**
   - Set `DEBUG = False`
   - Configure `ALLOWED_HOSTS`
   - Use PostgreSQL or MySQL instead of SQLite
   - Configure static file serving

2. **Recommended Platforms**
   - Heroku
   - PythonAnywhere
   - DigitalOcean
   - AWS EC2
   - Google Cloud Platform

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Developer

Developed with ❤️ for Azra Maternity Home

## 🙏 Acknowledgments

- Dr. Ayesha Amjad and the medical team at Azra Maternity Home
- Swiper.js for the beautiful carousels
- Font Awesome for the icon library
- Google Fonts for typography

---

**⭐ If you find this project useful, please consider giving it a star!**

*For any inquiries or support, please contact us through our website or social media channels.*
