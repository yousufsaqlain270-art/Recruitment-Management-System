from flask import Blueprint, request, jsonify, session
from werkzeug.security import check_password_hash

from app.models.user import User


auth_bp = Blueprint(
    "auth_bp",
    __name__
)


# =====================================================
# LOGIN
# =====================================================

@auth_bp.route("/api/auth/login", methods=["POST"])
def login():

    data = request.get_json() or {}

    username = data.get("username", "").strip()
    password = data.get("password", "")

    if not username or not password:
        return jsonify({
            "message": "Username and password are required."
        }), 400

    user = User.query.filter_by(
        username=username
    ).first()

    if not user:
        return jsonify({
            "message": "Invalid username or password."
        }), 401

    if not check_password_hash(
        user.password,
        password
    ):
        return jsonify({
            "message": "Invalid username or password."
        }), 401

    # Store authenticated user in Flask session
    session["user_id"] = user.id

    return jsonify({

        "message": "Login successful",

        "user": {
            "id": user.id,
            "username": user.username,
            "full_name": user.full_name,
            "email": user.email,
            "role": user.role
        }

    }), 200


# =====================================================
# CURRENT USER
# =====================================================

@auth_bp.route("/api/auth/me", methods=["GET"])
def current_user():

    user_id = session.get("user_id")

    if not user_id:
        return jsonify({
            "message": "Not authenticated."
        }), 401

    user = User.query.get(user_id)

    if not user:
        session.clear()

        return jsonify({
            "message": "User not found."
        }), 401

    return jsonify({

        "user": {
            "id": user.id,
            "username": user.username,
            "full_name": user.full_name,
            "email": user.email,
            "role": user.role
        }

    }), 200


# =====================================================
# LOGOUT
# =====================================================

@auth_bp.route("/api/auth/logout", methods=["POST"])
def logout():

    session.clear()

    return jsonify({
        "message": "Logout successful."
    }), 200