import os


class Config:

    # =====================================================
    # SECURITY
    # =====================================================

    SECRET_KEY = "RMS_2026"

    # =====================================================
    # DATABASE
    # =====================================================

    SQLALCHEMY_DATABASE_URI = "sqlite:///database.db"

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # =====================================================
    # SESSION
    # =====================================================

    # Important for React frontend -> Flask backend
    SESSION_COOKIE_HTTPONLY = True

    # Required for local development when frontend/backend
    # are running on different origins.
    SESSION_COOKIE_SAMESITE = "None"

    # We are using HTTP locally, so this must be False.
    SESSION_COOKIE_SECURE = False

    # =====================================================
    # UPLOADS
    # =====================================================

    UPLOAD_FOLDER = os.path.join(
        os.getcwd(),
        "uploads"
    )

    MAX_CONTENT_LENGTH = 50 * 1024 * 1024