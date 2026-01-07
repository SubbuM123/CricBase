import { Matches } from "../models/matches";
import { Series } from "../models/series";
import pool from "./connection";

// ==================== RETRIEVE OPERATIONS ====================

export async function getAllMatches(): Promise<Matches[]> {
    const [rows] = await pool.query('SELECT * FROM Matches');
    return rows as Matches[];
}

export async function getMatchById(matchId: string): Promise<Matches | undefined> {
    const [rows] = await pool.query('SELECT * FROM Matches WHERE MatchID = ? LIMIT 1', [matchId]);
    const result = rows as Matches[];
    return result.length ? result[0] : undefined;
}

export async function getMatchesByTeam(teamName: string): Promise<Matches[]> {
    const [rows] = await pool.query(
        'SELECT * FROM Matches WHERE Team1 = ? OR Team2 = ?',
        [teamName, teamName]
    );
    return rows as Matches[];
}

export async function getMatchesByFormat(format: string): Promise<Matches[]> {
    const [rows] = await pool.query('SELECT * FROM Matches WHERE Format = ?', [format]);
    return rows as Matches[];
}

export async function getMatchesByVenue(venue: string): Promise<Matches[]> {
    const [rows] = await pool.query('SELECT * FROM Matches WHERE Venue = ?', [venue]);
    return rows as Matches[];
}

export async function getMatchesBySeries(seriesId: string): Promise<Matches[]> {
    const [rows] = await pool.query('SELECT * FROM Matches WHERE SeriesID = ?', [seriesId]);
    return rows as Matches[];
}

export async function getMatchesByDateRange(startDate: string, endDate: string): Promise<Matches[]> {
    // Assumes Date column is of a DATE/DATETIME type or comparable string in DB
    const [rows] = await pool.query(
        'SELECT * FROM Matches WHERE Date BETWEEN ? AND ?',
        [startDate, endDate]
    );
    return rows as Matches[];
}

export async function getMatchesByPOTM(playerName: string): Promise<Matches[]> {
    const [rows] = await pool.query('SELECT * FROM Matches WHERE POTM = ?', [playerName]);
    return rows as Matches[];
}

// ==================== CREATE OPERATIONS ====================

export async function createMatch(newMatch: Matches): Promise<Matches> {
    const sql = `INSERT INTO Matches (MatchID, Date, Team1, Team2, Format, Result, POTM, GroupID, Venue, SeriesID)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await pool.query(sql, [
        newMatch.MatchID,
        newMatch.Date,
        newMatch.Team1,
        newMatch.Team2,
        newMatch.Format,
        newMatch.Result,
        newMatch.POTM,
        newMatch.GroupID,
        newMatch.Venue,
        newMatch.SeriesID,
    ]);
    return newMatch;
}

// ==================== UPDATE OPERATIONS ====================

export async function updateMatch(matchId: string, updates: Partial<Matches>): Promise<Matches | undefined> {
    const keys = Object.keys(updates) as (keyof Matches)[];
    if (!keys.length) return getMatchById(matchId);
    const setSql = keys.map(k => `${String(k)} = ?`).join(', ');
    const params = keys.map(k => (updates as any)[k]);
    params.push(matchId);
    await pool.query(`UPDATE Matches SET ${setSql} WHERE MatchID = ?`, params);
    return getMatchById(matchId);
}

export async function updateMatchResult(matchId: string, result: string, potm: string): Promise<Matches | undefined> {
    await pool.query('UPDATE Matches SET Result = ?, POTM = ? WHERE MatchID = ?', [result, potm, matchId]);
    return getMatchById(matchId);
}

// ==================== DELETE OPERATIONS ====================

export async function deleteMatch(matchId: string): Promise<boolean> {
    const [res]: any = await pool.query('DELETE FROM Matches WHERE MatchID = ?', [matchId]);
    return res.affectedRows > 0;
}

// ==================== SERIES RETRIEVE OPERATIONS ====================

export async function getAllSeries(): Promise<Series[]> {
    const [rows] = await pool.query('SELECT * FROM Series');
    return rows as Series[];
}

export async function getSeriesById(seriesId: string): Promise<Series | undefined> {
    const [rows] = await pool.query('SELECT * FROM Series WHERE SeriesID = ? LIMIT 1', [seriesId]);
    const result = rows as Series[];
    return result.length ? result[0] : undefined;
}

export async function getSeriesByName(seriesName: string): Promise<Series | undefined> {
    const [rows] = await pool.query('SELECT * FROM Series WHERE SeriesName = ? LIMIT 1', [seriesName]);
    const result = rows as Series[];
    return result.length ? result[0] : undefined;
}

export async function getSeriesByTeam(teamName: string): Promise<Series[]> {
    const [rows] = await pool.query('SELECT * FROM Series WHERE Team1 = ? OR Team2 = ?', [teamName, teamName]);
    return rows as Series[];
}

export async function getSeriesByFormat(format: string): Promise<Series[]> {
    const [rows] = await pool.query('SELECT * FROM Series WHERE Format = ?', [format]);
    return rows as Series[];
}

export async function getSeriesByYear(year: string): Promise<Series[]> {
    const [rows] = await pool.query('SELECT * FROM Series WHERE year = ?', [year]);
    return rows as Series[];
}

export async function getSeriesByWinner(winnerTeam: string): Promise<Series[]> {
    const [rows] = await pool.query('SELECT * FROM Series WHERE Result = ?', [winnerTeam]);
    return rows as Series[];
}

// ==================== SERIES CREATE OPERATIONS ====================

export async function createSeries(newSeries: Series): Promise<Series> {
    const sql = `INSERT INTO Series (SeriesID, SeriesName, Team1, Team2, year, Result, Score, TotalMatches, Format)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await pool.query(sql, [
        newSeries.SeriesID,
        newSeries.SeriesName,
        newSeries.Team1,
        newSeries.Team2,
        newSeries.year,
        newSeries.Result,
        newSeries.Score,
        newSeries.TotalMatches,
        newSeries.Format,
    ]);
    return newSeries;
}

// ==================== SERIES UPDATE OPERATIONS ====================

export async function updateSeries(seriesId: string, updates: Partial<Series>): Promise<Series | undefined> {
    const keys = Object.keys(updates) as (keyof Series)[];
    if (!keys.length) return getSeriesById(seriesId);
    const setSql = keys.map(k => `${String(k)} = ?`).join(', ');
    const params = keys.map(k => (updates as any)[k]);
    params.push(seriesId);
    await pool.query(`UPDATE Series SET ${setSql} WHERE SeriesID = ?`, params);
    return getSeriesById(seriesId);
}

export async function updateSeriesResult(seriesId: string, result: string, score: string): Promise<Series | undefined> {
    await pool.query('UPDATE Series SET Result = ?, Score = ? WHERE SeriesID = ?', [result, score, seriesId]);
    return getSeriesById(seriesId);
}

// ==================== SERIES DELETE OPERATIONS ====================

export async function deleteSeries(seriesId: string): Promise<boolean> {
    const [res]: any = await pool.query('DELETE FROM Series WHERE SeriesID = ?', [seriesId]);
    return res.affectedRows > 0;
}

// ==================== ADVANCED STATS OPERATIONS ====================

export async function getUpsetsData(): Promise<any[]> {
    const connection = await pool.getConnection();
    try {
        await connection.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
        await connection.query('START TRANSACTION');

        const sql = `
            SELECT s.Result, COUNT(*) AS number_upsets
            FROM Series s
            WHERE (
                (s.Result = s.Team1) AND
                ((SELECT COUNT(*) FROM Series temp1 WHERE temp1.Result = s.Team1) < (SELECT COUNT(*) FROM Series temp2 WHERE temp2.Result = s.Team2))
            ) OR (
                (s.Result = s.Team2) AND
                ((SELECT COUNT(*) FROM Series temp3 WHERE temp3.Result = s.Team2) < (SELECT COUNT(*) FROM Series temp4 WHERE temp4.Result = s.Team1))
            )
            GROUP BY s.Result
            ORDER BY number_upsets DESC
        `;
        
        const [rows] = await connection.query(sql);
        
        await connection.query('COMMIT');
        
        return rows as any[];
    } catch (error) {
        try {
            await connection.query('ROLLBACK');
        } catch (e) {}
        throw error;
    } finally {
        await connection.release();
    }
}

export async function getIndiasWinPercentage(): Promise<any[]> {
    const connection = await pool.getConnection();
    try {
        await connection.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
        await connection.query('START TRANSACTION');

        const sql = `
            SELECT GroupID, Wins.totalWins/A.totalMatches as WinPercentage 
            FROM (SELECT GroupID, Count(*) as totalWins FROM Matches WHERE Result = 'India' GROUP BY GroupID) as Wins 
                NATURAL JOIN (SELECT GroupID, Count(*) as totalMatches FROM Matches WHERE (Team1 = 'India' OR Team2 = 'India') GROUP BY GroupID) as A
            ORDER BY WinPercentage DESC
        `;
        
        const [rows] = await connection.query(sql);
        
        await connection.query('COMMIT');
        
        return rows as any[];
    } catch (error) {
        try {
            await connection.query('ROLLBACK');
        } catch (e) {}
        throw error;
    } finally {
        await connection.release();
    }
}

export async function getHomeFieldAdvantage(homeTeam: string): Promise<any[]> {
    const connection = await pool.getConnection();
    try {
        const sql = `CALL GetHomeFieldAdvantage(?)`;
        
        const [results] = await connection.query(sql, [homeTeam]);
        
        // Stored procedure returns results in first element of array
        const rows = Array.isArray(results) && results.length > 0 ? results[0] : [];
        
        return rows as any[];
    } catch (error) {
        console.error('Error calling GetHomeFieldAdvantage:', error);
        throw error;
    } finally {
        await connection.release();
    }
}

export async function getNumAwards(homeTeam: string): Promise<any[]> {
    const connection = await pool.getConnection();
    try {
        const sql = `CALL GetNumAwards(?)`;
        
        const [results] = await connection.query(sql, [homeTeam]);
        
        // Stored procedure returns results in first element of array
        const rows = Array.isArray(results) && results.length > 0 ? results[0] : [];
        
        return rows as any[];
    } catch (error) {
        console.error('Error calling GetNumAwards:', error);
        throw error;
    } finally {
        await connection.release();
    }
}
