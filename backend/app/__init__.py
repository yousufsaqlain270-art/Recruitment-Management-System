from flask import Flask

from app.config import Config
from app.extensions import db, cors

from app.routes.candidates import candidate_bp
from app.routes.roles import role_bp


def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    db.init_app(app)
    cors.init_app(
    app,
    resources={r"/api/*": {"origins": "*"}}
)

    # Import models
    from app.models import User, Role, Candidate

    # Register Blueprints
    app.register_blueprint(candidate_bp)
    app.register_blueprint(role_bp)
    @app.route("/")
    def home():

        return {
            "application": "Recruitment Management System",
            "version": "1.0",
            "developer": "Saqlain Wani",
            "status": "Backend Running"
        }

    with app.app_context():
        db.create_all()

    return app