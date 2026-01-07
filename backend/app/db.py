import os
from dotenv import load_dotenv
from flask import g
import pymysql
from contextlib import contextmanager

ENV_PATH = os.path.join(os.path.dirname(__file__), '..', '..', 'server', '.env')
if os.path.exists(ENV_PATH):
    load_dotenv(ENV_PATH)

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": int(os.getenv("DB_PORT", 3306)),
    "user": os.getenv("DB_USER"),
    "password": os.getenv("DB_PASSWORD", ""),
    "database": os.getenv("DB_NAME"),
    "cursorclass": pymysql.cursors.DictCursor,
    "autocommit": False,
}

def get_db():
    if "db_conn" not in g:
        g.db_conn = pymysql.connect(**DB_CONFIG)
    return g.db_conn

def close_db(e=None):
    connection = g.pop("db_conn", None)
    if connection:
        connection.close()
    
@contextmanager
def get_db_cursor():
    conn = get_db()
    cursor = conn.cursor()
    try:
        yield cursor
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
