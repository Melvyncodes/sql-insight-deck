SELECT form AS label, SUM(cracks + glaze) AS value
FROM inspections
WHERE month = :month
GROUP BY form
ORDER BY value DESC, label;
