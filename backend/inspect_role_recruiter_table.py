from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

with app.app_context():

    rows = db.session.execute(
        text("PRAGMA table_info(role_recruiters)")
    ).fetchall()

    print("\n====================================")
    print("ROLE_RECRUITERS TABLE")
    print("====================================")

    if not rows:
        print("Table does not exist or has no columns.")

    else:
        for row in rows:
            print(
                f"Column: {row[1]} | "
                f"Type: {row[2]} | "
                f"Nullable: {row[3]} | "
                f"Primary Key: {row[5]}"
            )

    print("====================================\n")