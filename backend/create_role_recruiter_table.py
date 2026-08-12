from app import create_app
from app.extensions import db
from app.models.role_recruiter import RoleRecruiter
from sqlalchemy import text

app = create_app()

with app.app_context():
    tables = db.session.execute(
        text(
            "SELECT name FROM sqlite_master "
            "WHERE type='table' AND name='role_recruiters'"
        )
    ).fetchall()

    if tables:
        print("role_recruiters table already exists.")
    else:
        RoleRecruiter.__table__.create(db.engine)
        print("role_recruiters table created successfully.")