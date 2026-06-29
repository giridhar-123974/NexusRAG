import base64
import hashlib
import hmac
import json
import time
from typing import Optional

SECRET_KEY = "nexusrag-enterprise-secret-key-change-in-prod"

class AuthUtils:
    @staticmethod
    def hash_password(password: str) -> str:
        salt = base64.b64encode(hashlib.sha256(password.encode()).digest()[:16]).decode()
        pwd_hash = hashlib.pbkdf2_hmac(
            'sha256',
            password.encode('utf-8'),
            salt.encode('utf-8'),
            100000
        )
        return f"{salt}:{base64.b64encode(pwd_hash).decode()}"

    @staticmethod
    def verify_password(password: str, hashed_password: str) -> bool:
        try:
            salt, stored_hash = hashed_password.split(":")
            pwd_hash = hashlib.pbkdf2_hmac(
                'sha256',
                password.encode('utf-8'),
                salt.encode('utf-8'),
                100000
            )
            return stored_hash == base64.b64encode(pwd_hash).decode()
        except Exception:
            return False

    @staticmethod
    def create_token(payload: dict, expires_in: int = 86400) -> str:
        header = {"alg": "HS256", "typ": "JWT"}
        payload_copy = payload.copy()
        payload_copy["exp"] = int(time.time()) + expires_in
        
        header_b64 = base64.urlsafe_b64encode(json.dumps(header).encode()).decode().rstrip("=")
        payload_b64 = base64.urlsafe_b64encode(json.dumps(payload_copy).encode()).decode().rstrip("=")
        
        signature = hmac.new(
            SECRET_KEY.encode(),
            f"{header_b64}.{payload_b64}".encode(),
            hashlib.sha256
        ).digest()
        signature_b64 = base64.urlsafe_b64encode(signature).decode().rstrip("=")
        return f"{header_b64}.{payload_b64}.{signature_b64}"

    @staticmethod
    def verify_token(token: str) -> Optional[dict]:
        try:
            parts = token.split(".")
            if len(parts) != 3:
                return None
            header_b64, payload_b64, signature_b64 = parts
            
            reconstructed_sig = hmac.new(
                SECRET_KEY.encode(),
                f"{header_b64}.{payload_b64}".encode(),
                hashlib.sha256
            ).digest()
            reconstructed_sig_b64 = base64.urlsafe_b64encode(reconstructed_sig).decode().rstrip("=")
            
            if not hmac.compare_digest(signature_b64, reconstructed_sig_b64):
                return None
                
            payload_padded = payload_b64 + "=" * ((4 - len(payload_b64) % 4) % 4)
            payload = json.loads(base64.urlsafe_b64decode(payload_padded).decode())
            
            if payload.get("exp", 0) < time.time():
                return None
            return payload
        except Exception:
            return None
