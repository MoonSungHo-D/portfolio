-- SQLite · heldout(case_id, arm, rep, n_quotes, all_found)
-- all_found 1=확보, 0=누락, NULL=미채점
WITH per_question AS (
  SELECT case_id, n_quotes, MIN(all_found) AS passed_all
  FROM heldout
  WHERE all_found IS NOT NULL
  GROUP BY case_id, n_quotes
  HAVING COUNT(*) = 6
)
SELECT CASE WHEN n_quotes = 1 THEN '1' ELSE '2+' END AS quotes,
       COUNT(*) AS questions,
       SUM(1 - passed_all) AS missed,
       ROUND(100.0 * AVG(1 - passed_all), 1) AS miss_pct
FROM per_question
GROUP BY 1 ORDER BY 1;