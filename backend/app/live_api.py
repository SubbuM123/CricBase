import requests


def fetch_live_matches():
    """Fetch live matches from CricketDataAPI and return a dict.

    This function does not call exit(); it raises exceptions or returns
    a dict with error information so it is safe to call from a Flask view.
    """
    api_key = "39f55e5e-30bc-4915-a3bf-005d0a33be6e"
    url = "https://api.cricapi.com/v1/currentMatches"

    try:
        response = requests.get(url, params={"apikey": api_key}, timeout=10)
    except requests.RequestException as exc:
        return {"error": "request_failed", "message": str(exc)}

    if response.status_code != 200:
        return {"error": "bad_status", "status_code": response.status_code, "message": response.text}

    try:
        data = response.json()
    except Exception as exc:
        return {"error": "parse_error", "message": str(exc)}

    if data.get("status") == "failure":
        return {"error": "api_error", "message": data.get("reason", "Unknown error")}

    matches = data.get("data", [])

    if not matches:
        return {"error": "no_matches_found"}

    # Get the first match
    match = matches[0]
    teams = match.get('teams', ['N/A', 'N/A'])
    scores = match.get('score', [])
    
    team_a_score = f"{scores[0]['r']}/{scores[0]['w']} ({scores[0]['o']} ov)" if len(scores) > 0 else "N/A"
    team_b_score = f"{scores[1]['r']}/{scores[1]['w']} ({scores[1]['o']} ov)" if len(scores) > 1 else "N/A"

    result = {
        "description": match.get('name', 'N/A'),
        "location": match.get('venue', 'N/A'),
        "current": match.get('status', 'N/A'),
        "status": match.get('status', 'N/A'),
        "team_a": teams[0] if len(teams) > 0 else 'N/A',
        "team_a_score": team_a_score,
        "team_b": teams[1] if len(teams) > 1 else 'N/A',
        "team_b_score": team_b_score,
        "full_scoreboard": f"https://www.cricapi.com/match/{match.get('id', '')}",
        "credits": "CricAPI",
    }

    return result