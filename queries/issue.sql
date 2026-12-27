WITH totals AS (
    SELECT SUM(cracks) AS cracks, SUM(glaze) AS glaze
    FROM inspections
    WHERE month = :month
)
SELECT 'Crack' AS label, cracks AS value FROM totals
UNION ALL
SELECT 'Glaze flaw' AS label, glaze AS value FROM totals
ORDER BY value DESC, label;
