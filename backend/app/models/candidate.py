from datetime import datetime
from app.extensions import db


class Candidate(db.Model):

    __tablename__ = "candidates"

    id = db.Column(db.Integer, primary_key=True)

    role_id = db.Column(
        db.Integer,
        db.ForeignKey("roles.id"),
        nullable=False
    )

    source = db.Column(db.String(50), nullable=False)

    recruiter = db.Column(db.String(20))

    name = db.Column(db.String(200), nullable=False)

    linkedin = db.Column(db.String(500))

    designation = db.Column(db.String(200))

    company = db.Column(db.String(200))

    experience = db.Column(db.String(50))

    phone = db.Column(db.String(20))

    email = db.Column(db.String(200))

    location = db.Column(db.String(150))

    current_ctc = db.Column(db.String(50))

    expected_ctc = db.Column(db.String(50))

    notice_period = db.Column(db.String(50))

    reason_for_change = db.Column(db.Text)

    remarks = db.Column(db.Text)

    stage = db.Column(
        db.String(100),
        default="Unscreened Candidates"
    )

    pipeline_stage = db.Column(db.String(100))

    resume_file_name = db.Column(db.String(255))

    resume_file_path = db.Column(db.String(500))

    created_date = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return f"<Candidate {self.name}>"