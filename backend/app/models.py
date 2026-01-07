from typing import Optional, TypedDict
from datetime import datetime


MATCHES_TABLE = "Matches"
MATCHES_COLUMNS = (
    "MatchID",
    "Date",
    "Team1",
    "Team2",
    "Format",
    "Result",
    "POTM",
    "GroupID",
    "Venue",
    "SeriesID",
)

class MatchRow(TypedDict, total=False):
    MatchID: str
    Date: Optional[datetime]
    Team1: Optional[str]
    Team2: Optional[str]
    Format: Optional[str]
    Result: Optional[str]
    POTM: Optional[str]
    GroupID: Optional[str]
    Venue: Optional[str]
    SeriesID: Optional[str]