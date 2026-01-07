SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
BEGIN;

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
ORDER BY number_upsets DESC;

COMMIT;
