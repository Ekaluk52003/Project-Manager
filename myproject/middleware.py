"""Project-specific middleware."""
from inertia import share


class InertiaAuthShareMiddleware:
    """Expose the current user on every Inertia response as `auth.user`."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        user = getattr(request, 'user', None)
        payload = None
        if user is not None and user.is_authenticated:
            payload = {
                'id': user.id,
                'username': user.username,
                'email': user.email,
            }
        share(request, auth={'user': payload})
        return self.get_response(request)
