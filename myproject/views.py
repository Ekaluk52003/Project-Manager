"""
Views for myproject project.
"""
import json

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.db import IntegrityError
from django.shortcuts import redirect
from inertia import render as inertia_render


def _payload(request):
    """Return request body as a dict, supporting both Inertia JSON and form posts."""
    if request.POST:
        return request.POST
    if request.body:
        try:
            data = json.loads(request.body.decode('utf-8') or '{}')
            return data if isinstance(data, dict) else {}
        except (ValueError, UnicodeDecodeError):
            return {}
    return {}


def home(request):
    """Public landing page."""
    return inertia_render(request, 'home', {
        'message': 'Welcome to Django + Inertia.js!',
        'project_name': 'myproject',
        'frontend': 'react',
        'typescript': True,
    })


def login_view(request):
    """GET renders the login page; POST authenticates and redirects."""
    if request.method == 'POST':
        data = _payload(request)
        username = (data.get('username') or '').strip()
        password = data.get('password') or ''

        errors = {}
        if not username:
            errors['username'] = 'Username is required.'
        if not password:
            errors['password'] = 'Password is required.'

        if not errors:
            user = authenticate(request, username=username, password=password)
            if user is None:
                errors['username'] = 'Invalid username or password.'
            else:
                login(request, user)
                return redirect('dashboard')

        return inertia_render(request, 'login', {
            'errors': errors,
            'username': username,
        })

    if request.user.is_authenticated:
        return redirect('dashboard')
    return inertia_render(request, 'login', {'errors': {}, 'username': ''})


def register_view(request):
    """GET renders the register page; POST creates a user and logs them in."""
    if request.method == 'POST':
        data = _payload(request)
        username = (data.get('username') or '').strip()
        email = (data.get('email') or '').strip()
        password = data.get('password') or ''
        password_confirm = data.get('password_confirm') or ''

        errors = {}
        if len(username) < 3:
            errors['username'] = 'Username must be at least 3 characters.'
        if '@' not in email or '.' not in email:
            errors['email'] = 'Enter a valid email address.'
        if len(password) < 8:
            errors['password'] = 'Password must be at least 8 characters.'
        if password != password_confirm:
            errors['password_confirm'] = 'Passwords do not match.'
        if 'username' not in errors and User.objects.filter(username=username).exists():
            errors['username'] = 'Username already taken.'

        if errors:
            return inertia_render(request, 'register', {
                'errors': errors,
                'username': username,
                'email': email,
            })

        try:
            user = User.objects.create_user(
                username=username, email=email, password=password,
            )
        except IntegrityError:
            return inertia_render(request, 'register', {
                'errors': {'username': 'Username already taken.'},
                'username': username,
                'email': email,
            })

        login(request, user)
        return redirect('dashboard')

    if request.user.is_authenticated:
        return redirect('dashboard')
    return inertia_render(request, 'register', {
        'errors': {}, 'username': '', 'email': '',
    })


def logout_view(request):
    """Accept POST to log out (GET is rejected to avoid CSRF-less logout)."""
    if request.method == 'POST':
        logout(request)
    return redirect('home')


@login_required
def dashboard(request):
    """Protected dashboard for authenticated users."""
    user = request.user
    return inertia_render(request, 'dashboard', {
        'stats': {
            'user_id': user.id,
            'date_joined': user.date_joined.isoformat(),
            'last_login': user.last_login.isoformat() if user.last_login else None,
        },
    })