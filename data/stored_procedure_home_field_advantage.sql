DELIMITER $$

CREATE PROCEDURE GetHomeFieldAdvantage(IN homeTeam VARCHAR(255))
BEGIN
    SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
    START TRANSACTION;
    
    SELECT HomeWinsTable.TeamName, ((HomeWinsTable.HomeWins / HomeGamesTable.HomeGames) - (AwayWinsTable.AwayWins / AwayGamesTable.AwayGames)) AS HomeFieldAdvantage
    FROM (SELECT team1 AS TeamName, COUNT(*) AS HomeWins
    FROM Series s1
    WHERE team1 = Result AND team1 = homeTeam
    GROUP BY team1) AS HomeWinsTable
    JOIN (SELECT team1 AS TeamName, COUNT(*) AS HomeGames
    FROM Series s2
    WHERE team1 = homeTeam
    GROUP BY team1) AS HomeGamesTable ON (HomeWinsTable.TeamName = HomeGamesTable.TeamName)
    JOIN (SELECT team2 AS TeamName, COUNT(*) AS AwayWins
    FROM Series s3
    WHERE team2 = Result AND team2 = homeTeam
    GROUP BY team2) AS AwayWinsTable ON (HomeWinsTable.TeamName = AwayWinsTable.TeamName)
    JOIN (SELECT team2 AS TeamName, COUNT(*) AS AwayGames
    FROM Series s4
    WHERE team2 = homeTeam
    GROUP BY team2) AS AwayGamesTable ON (HomeWinsTable.TeamName = AwayGamesTable.TeamName)
    ORDER BY HomeFieldAdvantage DESC;
    
    COMMIT;
END$$

DELIMITER ;
