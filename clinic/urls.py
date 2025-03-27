from django.contrib import admin
from django.urls import path
from my2app import views
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # Add trailing slash to admin URL for consistency
    path('admin/', admin.site.urls),  # Fixed: added trailing slash
    path('', views.home, name='home'),
    path('book-appointment/', views.book_appointment, name='book_appointment'),
]

# Remove the duplicate static files configuration
# This was duplicated in your file
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)