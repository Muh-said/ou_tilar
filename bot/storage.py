import sqlite3
from pathlib import Path


class EnrollmentStore:
    def __init__(self, db_path: str) -> None:
        self.db_path = Path(db_path)
        self._init_db()

    def _init_db(self) -> None:
        with sqlite3.connect(self.db_path) as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS enrollments (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    full_name TEXT NOT NULL,
                    phone TEXT NOT NULL,
                    course_id TEXT NOT NULL,
                    format TEXT NOT NULL,
                    telegram_user_id INTEGER,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
                """
            )
            conn.commit()

    def add_enrollment(
        self,
        full_name: str,
        phone: str,
        course_id: str,
        fmt: str,
        telegram_user_id: int | None = None,
    ) -> int:
        with sqlite3.connect(self.db_path) as conn:
            cur = conn.execute(
                """
                INSERT INTO enrollments (full_name, phone, course_id, format, telegram_user_id)
                VALUES (?, ?, ?, ?, ?)
                """,
                (full_name, phone, course_id, fmt, telegram_user_id),
            )
            conn.commit()
            return int(cur.lastrowid)
