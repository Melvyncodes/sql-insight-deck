SELECT form AS label, SUM(cracks + glaze) AS seconds,
       SUM(fired) AS fired,
       ROUND(100.0 * SUM(cracks + glaze) / SUM(fired), 1) AS value
FROM inspections
WHERE month = :month
GROUP BY form
ORDER BY value DESC, label;
