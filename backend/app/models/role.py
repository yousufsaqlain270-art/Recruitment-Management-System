from datetime import datetime

from app.extensions import db


class Role(db.Model):

    __tablename__ = "roles"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    role_code = db.Column(
        db.String(20),
        unique=True,
        nullable=False
    )

    job_title = db.Column(
        db.String(200),
        nullable=False
    )

    client = db.Column(
        db.String(200),
        nullable=False
    )

    recruiter = db.Column(
        db.String(100),
        nullable=False
    )

    status = db.Column(
        db.String(50),
        default="Open"
    )

    # -----------------------------
    # Job Description (Typed)
    # -----------------------------
    job_description = db.Column(
        db.Text,
        nullable=True
    )

    # -----------------------------
    # Uploaded JD File
    # -----------------------------
    jd_file_name = db.Column(
        db.String(255),
        nullable=True
    )

    jd_file_path = db.Column(
        db.String(500),
        nullable=True
    )

    created_date = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    candidates = db.relationship(
        "Candidate",
        backref="role",
        lazy=True
    )

    def __repr__(self):
        return f"<Role {self.role_code} - {self.job_title}>"