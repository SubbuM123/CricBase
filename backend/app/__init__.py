from flask import Flask
from flask_cors import CORS
from .db import close_db
from . import routes
def create_app(config=None):
    """Application factory for the Flask app."""
    app = Flask(__name__, static_folder=None)

    if config:
        app.config.update(config)

    @app.teardown_appcontext
    def _close_db(error=None):
        close_db(error)

    CORS(app, resources={r"/api/*": {"origins": "*"}, r"/plot/*": {"origins": "*"}, r"/live-api": {"origins": "*"}})

    app.register_blueprint(routes.bp, url_prefix="/api")
    return app
