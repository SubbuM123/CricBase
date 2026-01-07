DELIMITER $$

CREATE PROCEDURE GetNumAwards(IN homeTeam VARCHAR(255))
BEGIN
    SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
    START TRANSACTION;
    
    SELECT p.Venue, p.Player AS TopPlayer, p.NumAwards
    FROM (SELECT     
            m.Venue,
            m.POTM AS Player,
            COUNT(*) AS NumAwards
        FROM Matches m
        WHERE m.POTM IS NOT NULL AND m.POTM <> ''
        GROUP BY m.Venue, m.POTM) AS p
    JOIN (SELECT 
            q.Venue,
            MAX(q.NumAwards) AS MaxNumAwards
        FROM (SELECT m.Venue, m.POTM AS Player, COUNT(*) AS NumAwards
        FROM Matches m
        WHERE m.POTM IS NOT NULL AND m.POTM <> ''
        GROUP BY m.Venue, m.POTM) AS q
        GROUP BY q.Venue) AS m
    ON p.Venue = m.Venue
    AND p.NumAwards = m.MaxNumAwards
    ORDER BY p.NumAwards Limit 15;
    
    COMMIT;
END$$

DELIMITER ;
