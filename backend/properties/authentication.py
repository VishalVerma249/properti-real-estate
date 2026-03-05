from rest_framework_simplejwt.authentication import JWTAuthentication

class CookieJWTAuthentication(JWTAuthentication):
    def authenticate(self, request):
        header = self.get_header(request)
        
        # If the header exists, use the default behavior (so standard clients still work if needed)
        if header is not None:
            raw_token = self.get_raw_token(header)
            if raw_token is not None:
                return super().authenticate(request)
        
        # Otherwise, try to extract the token from the HttpOnly cookie
        raw_token = request.COOKIES.get('access_token') or None
        if raw_token is None:
            return None

        validated_token = self.get_validated_token(raw_token)
        return self.get_user(validated_token), validated_token
