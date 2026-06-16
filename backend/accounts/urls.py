from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('users/', views.users_list_view, name='users-list'),
    path('users/<int:user_id>/delete/', views.delete_user_view, name='delete-user'),
]
