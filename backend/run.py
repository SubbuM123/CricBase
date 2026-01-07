"""Entrypoint for the backend Flask application.

This file constructs the Flask app using the application factory in
`backend.app` and provides a simple health endpoint. Actual API routes
are registered in `backend/app/routes.py`.
"""

import os
from flask import jsonify

from app import create_app

# Create app using factory
app = create_app()


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)