
import { MatchesData, SeriesData } from "./mockData";

export interface Matches {
    MatchID: string;
    Date: string;
    Team1: string;
    Team2: string;
    Format: string;
    Result: string;
    POTM: string;
    GroupID: string;
    Venue: string;
    SeriesID: string;
}

export interface Series {
    SeriesID: string;
    SeriesName: string;
    Team1: string;
    Team2: string;
    year: string;
    Result: string;
    Score: string;
    TotalMatches: string;
    Format: string;
}
export async function getMatchById(matchId: string): Promise<Matches | undefined> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const match = MatchesData.find(m => m.MatchID === matchId);
            resolve(match);
        }, 2);
    });
}


export async function getSeriesById(seriesId: string): Promise<Series | undefined> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const series = SeriesData.find(s => s.SeriesID === seriesId);
            resolve(series);
        }, 2);
    });
}


