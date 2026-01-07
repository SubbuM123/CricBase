from flask import Blueprint, jsonify, request
from .db import get_db_cursor
from .models import MatchRow, MATCHES_TABLE, MATCHES_COLUMNS
from .live_api import fetch_live_matches

bp = Blueprint('api', __name__)


def serialize_match(match: MatchRow) -> dict:
    """Convert a MatchRow TypedDict to a dict object
    """
    if match is None:
        return None

    date_val = match.get('Date')
    date_iso = date_val.isoformat() if date_val is not None else None

    return {
        'MatchID': match.get('MatchID'),
        'Date': date_iso,
        'Team1': match.get('Team1'),
        'Team2': match.get('Team2'),
        'Format': match.get('Format'),
        'Result': match.get('Result'),
        'POTM': match.get('POTM'),
        'GroupID': match.get('GroupID'),
        'Venue': match.get('Venue'),
        'SeriesID': match.get('SeriesID'),
    }


@bp.route('/live-api')
def live_api():
    result = fetch_live_matches()
    return jsonify(result)


@bp.route('/matches', methods=['GET'])
def matches():
    """
    Fetch all matches from the database and return as JSON.
    """
    with get_db_cursor() as cursor:
        cursor.execute(f"SELECT {', '.join(MATCHES_COLUMNS)} FROM {MATCHES_TABLE}")
        matches = cursor.fetchall()
    serialized_matches = [serialize_match(m) for m in matches]
    return jsonify(serialized_matches)

@bp.route('/wins-per-format', methods=['GET'])
def wins_per_format():
    """Endpoint to get wins per format data."""
    try:
        # Extract required query parameters: team1 and team2 (canonical team names)
        team1_raw = request.args.get('team1')
        team2_raw = request.args.get('team2')

        # Validate presence
        if not team1_raw or not team2_raw:
            return jsonify({
                'error': 'missing_param',
                'detail': 'Both query parameters team1 and team2 are required'
            }), 400

        # Normalize (trim whitespace)
        team1 = team1_raw.strip()
        team2 = team2_raw.strip()

        # Basic validation: must be different and reasonably sized
        if team1 == team2:
            return jsonify({
                'error': 'invalid_params',
                'detail': 'team1 and team2 must be different'
            }), 400

        if len(team1) > 150 or len(team2) > 150:
            return jsonify({
                'error': 'invalid_params',
                'detail': 'team names are too long'
            }), 400
        
        # First, fetch all distinct formats from the database
        with get_db_cursor() as cursor:
            cursor.execute(f"SELECT DISTINCT Format FROM {MATCHES_TABLE} WHERE Format IN ('T20', 'Test', 'ODI')")
            formats = cursor.fetchall()
            cursor.execute(f"SELECT Format, Result AS Winner, COUNT(*) AS wins FROM {MATCHES_TABLE} WHERE (Result = %s OR Result = %s) AND Format IN ('T20', 'Test', 'ODI') GROUP BY Format, Result", (team1, team2))
            rows = cursor.fetchall()
        
        formats = [f["Format"] for f in formats]

        # Initialize the dict with zero counts for every format
        format_teams = {fmt: {team1: 0, team2: 0} for fmt in formats}

        # Apply aggregated rows onto the prefilled dict
        for row in rows:
            fmt = row.get('Format')
            winner = row.get('Winner')
            wins = row.get('wins', 0)

            # If a format isn't in dict, initialize it to 0
            if fmt not in format_teams:
                format_teams[fmt] = {team1: 0, team2: 0}

            # Defensive checks for just teams we want
            if winner in (team1, team2):
                format_teams[fmt][winner] = wins

        return jsonify({'team1': team1, 'team2': team2, 'format_info': format_teams}), 200
    
    except Exception as e:
        return jsonify({
            'error': 'database_error',
            'detail': str(e)
        }), 500



# @bp.route('/plot/best-teams')
# def plot_best_teams():
#     # Import the plotting helper lazily because it may bring heavy deps
#     try:
#         from ..plots.winsPerTeam import make_team_wins_plot
#     except Exception as exc:
#         current_app.logger.exception('Failed to import plotting utility')
#         return jsonify({"error": "plot_import_failed", "message": str(exc)}), 500

#     buffer = make_team_wins_plot()
#     return send_file(buffer, mimetype='image/png')
