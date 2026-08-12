from app.extensions import db


class RoleRecruiter(db.Model):

    __tablename__ = "role_recruiters"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    # Role being assigned
    role_id = db.Column(
        db.Integer,
        db.ForeignKey("roles.id"),
        nullable=False
    )

    # Recruiter/User receiving the role
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    # Relationships
    role = db.relationship(
        "Role",
        backref=db.backref(
            "recruiter_assignments",
            lazy=True,
            cascade="all, delete-orphan"
        )
    )

    user = db.relationship(
        "User",
        backref=db.backref(
            "role_assignments",
            lazy=True
        )
    )

    # Prevent assigning the same recruiter
    # to the same role more than once
    __table_args__ = (
        db.UniqueConstraint(
            "role_id",
            "user_id",
            name="uq_role_recruiter"
        ),
    )

    def __repr__(self):
        return (
            f"<RoleRecruiter "
            f"role_id={self.role_id} "
            f"user_id={self.user_id}>"
        )