# EMI Calculator

A responsive EMI calculator built for the Credit Samadhaan Software Development Intern assignment.

## Features
- Monthly EMI, total interest and total amount payable
- Tenure in years or months
- Indian rupee formatting
- Input validation, including 0% interest
- Results clear when inputs change; Reset clears everything
- Works on desktop and mobile

## Technologies
HTML, CSS and vanilla JavaScript. No libraries or build step.

## Run locally
Download or clone the project and open `index.html` in a browser.

## Accepted values
| Field | Range |
|---|---|
| Loan amount | ₹1,000 to ₹10,00,00,000 |
| Annual interest rate | 0% to 50% |
| Tenure | Whole number: 1–30 years or 1–360 months |

## Formula
`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

P = loan amount, r = annual rate / 12 / 100, n = number of months. At 0% interest, `EMI = P / n`.

Totals use the unrounded EMI, so a lender’s schedule may differ slightly. Results are estimates.
