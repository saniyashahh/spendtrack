# NOTES

## What I'd do next with more time

- Add search by merchant name.
- Allow users to add/edit transactions (stored in memory).
- Improve accessibility by adding better keyboard navigation and ARIA labels.
- Add automated tests for sorting, filtering and data aggregation.

## Assumptions

I didn't encounter any major ambiguities in the project brief, so I followed the requirements as written. The only implementation decisions I made were treating the date filters as inclusive and displaying informative empty states whenever no transactions matched the selected filters.

## If the dataset had 50,000 rows

For a larger dataset, I would avoid recalculating everything on every render. I would look into table virtualization for the transaction table, memoize expensive calculations, and preprocess aggregated data for the charts to improve performance.