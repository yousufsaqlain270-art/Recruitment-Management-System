from datetime import datetime

from app.extensions import db


class Role(db.Model):

    __tablename__ = "roles"

    # =====================================================
    # BASIC ROLE INFORMATION
    # =====================================================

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

    # =====================================================
    # ADDITIONAL ROLE DETAILS
    # =====================================================

    hiring_manager = db.Column(
        db.String(150),
        nullable=True
    )

    experience = db.Column(
        db.String(100),
        nullable=True
    )

    budget = db.Column(
        db.String(100),
        nullable=True
    )

    location = db.Column(
        db.String(200),
        nullable=True
    )

    # =====================================================
    # JOB DESCRIPTION
    # =====================================================

    job_description = db.Column(
        db.Text,
        nullable=True
    )

    # =====================================================
    # UPLOADED JD FILE
    # =====================================================

    jd_file_name = db.Column(
        db.String(255),
        nullable=True
    )

    jd_file_path = db.Column(
        db.String(500),
        nullable=True
    )

    # =====================================================
    # DATE
    # =====================================================

    created_date = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    # =====================================================
    # OWNER
    # =====================================================

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    # =====================================================
    # CANDIDATES
    # =====================================================

    candidates = db.relationship(
        "Candidate",
        backref="role",
        lazy=True
    )

    # =====================================================
    # REPRESENTATION
    # =====================================================

    def __repr__(self):

        return (
            f"<Role {self.role_code} - "
            f"{self.job_title}>"
        )