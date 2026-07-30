from flask import send_from_directory
from app import create_app
import os

app = create_app()

# ==========================================
# Serve Uploaded Resume Files
# ==========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "uploads",
    "resumes"
)

@app.route("/uploads/resumes/<path:filename>")
def uploaded_resume(filename):

    return send_from_directory(
        UPLOAD_FOLDER,
        filename
    )


if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )