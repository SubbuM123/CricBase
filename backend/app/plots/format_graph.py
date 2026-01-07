import pandas as pd
import requests
import numpy as np
import matplotlib.pyplot as plt
import io 

def make_team_wins_plot(team1, team2, base_url: str = "http://localhost:5000"):
    """Request wins-per-format and return a PNG BytesIO buffer with a grouped bar chart.

    Args:
        team1: canonical name of first team (string)
        team2: canonical name of second team (string)
        base_url: base url for API (default localhost:5000)

    Returns:
        io.BytesIO containing PNG image
    """
    url = f"{base_url}/api/wins-per-format"
    params = {"team1": team1, "team2": team2}

    resp = requests.get(url, params=params)
    resp.raise_for_status()
    response = resp.json()

    # Build wide DataFrame from nested dict: format -> {team1: n, team2: m}
    format_info = response.get('format_info', {})
    df = pd.DataFrame.from_dict(format_info, orient='index').reset_index().rename(columns={'index': 'Format'})

    # Ensure both team columns exist
    if team1 not in df.columns:
        df[team1] = 0
    if team2 not in df.columns:
        df[team2] = 0

    # Fill NaNs and coerce to int
    df[[team1, team2]] = df[[team1, team2]].fillna(0).astype(int)

    # Sort formats
    df = df.sort_values('Format').reset_index(drop=True)

    # Prepare plotting positions
    x = np.arange(len(df))
    width = 0.35

    fig, ax = plt.subplots(figsize=(8, 4.5))
    ax.bar(x - width/2, df[team1], width, label=team1)
    ax.bar(x + width/2, df[team2], width, label=team2)

    ax.set_xticks(x)
    ax.set_xticklabels(df['Format'], rotation=45, ha='right')
    ax.set_title(f'Wins per Format: {team1} vs {team2}')
    ax.set_ylabel('Number of Wins')
    ax.legend()
    plt.tight_layout()

    # Save to buffer and return
    buf = io.BytesIO()
    fig.savefig(buf, format='png')
    buf.seek(0)
    plt.close(fig)
    return buf
