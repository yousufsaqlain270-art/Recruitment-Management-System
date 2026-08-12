from flask import Flask

from app.config import Config
from app.extensions import db, cors

from app.routes.auth import auth_bp
from app.routes.users import user_bp
from app.routes.candidates import candidate_bp
from app.routes.roles import role_bp
from app.routes.dashboard import dashboard_bp


def create_app():

    app = Flask(__name__)

    # =====================================================
    # CONFIG
    # =====================================================

    app.config.from_object(Config)

    # =====================================================
    # DATABASE
    # =====================================================

    db.init_app(app)

    # =====================================================
    # CORS
    # =====================================================

    cors.init_app(
        app,
        resources={
            r"/api/*": {
                "origins": [
                    "http://localhost:5173",
                    "http://127.0.0.1:5173"
                ],
                "supports_credentials": True
            }
        }
    )

    # =====================================================
    # IMPORT MODELS
    # =====================================================

    from app.models.user import User
    from app.models.role import Role
    from app.models.candidate import Candidate
    from app.models.role_recruiter import RoleRecruiter

    # Prevent unused-import issues and ensure SQLAlchemy
    # registers all models before db.create_all()
    _ = User
    _ = Role
    _ = Candidate
    _ = RoleRecruiter

    # =====================================================
    # REGISTER BLUEPRINTS
    # =====================================================

    app.register_blueprint(auth_bp)

    app.register_blueprint(user_bp)

    app.register_blueprint(candidate_bp)

    app.register_blueprint(role_bp)

    app.register_blueprint(dashboard_bp)

    # =====================================================
    # HOME
    # =====================================================

    @app.route("/")
    def home():

        return {
            "application":
                "Recruitment Management System",

            "version":
                "1.0",

            "developer":
                "Saqlain Wani",

            "status":
                "Backend Running"
        }

    # =====================================================
    # CREATE DATABASE TABLES
    # =====================================================

    with app.app_context():

        db.create_all()

    return app