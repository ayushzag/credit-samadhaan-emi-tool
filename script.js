// EMI calculator: validate the inputs, calculate, and show the results.

const form = document.getElementById("emi-form");
const amountInput = document.getElementById("amount");
const rateInput = document.getElementById("rate");
const tenureInput = document.getElementById("tenure");
const tenureUnit = document.getElementById("tenure-unit");
const resultNote = document.getElementById("result-note");
const emiValue = document.getElementById("emi-value");
const totalInterestValue = document.getElementById("total-interest");
const totalAmountValue = document.getElementById("total-amount");

const defaultNote = resultNote.textContent;

// Indian digit grouping with two decimals, e.g. ₹10,00,000.00
const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

// principal = loan amount, annualRate = percent per year, months = instalments
function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // No interest (or too tiny to calculate reliably): split the loan equally
  if (monthlyRate < 1e-10) {
    return principal / months;
  }

  const growth = Math.pow(1 + monthlyRate, months); // (1 + r)^n
  return (principal * monthlyRate * growth) / (growth - 1);
}

// Remove old results so they never sit beside changed inputs
function clearResult(note = defaultNote) {
  emiValue.textContent = "₹ —";
  totalInterestValue.textContent = "₹ —";
  totalAmountValue.textContent = "₹ —";
  resultNote.textContent = note;
}

// Show or clear the error message under one field
function setError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  input.closest(".field").classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "");
}

// Check one field. Returns true if its value is acceptable.
function validate(input, min, max, wholeNumber) {
  const value = Number(input.value);
  let message = "";

  if (input.validity.badInput) {
    message = "Enter numbers only.";
  } else if (input.value === "") {
    message = "This field is required.";
  } else if (value < min || value > max) {
    message = `Enter a value from ${min.toLocaleString("en-IN")} to ${max.toLocaleString("en-IN")}.`;
  } else if (wholeNumber && !Number.isInteger(value)) {
    message = "Enter a whole number.";
  }

  setError(input, message);
  return message === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const maxTenure = tenureUnit.value === "years" ? 30 : 360;

  // Validate all three, so the user sees every error at once
  const results = [
    validate(amountInput, 1000, 100000000, false),
    validate(rateInput, 0, 50, false),
    validate(tenureInput, 1, maxTenure, true)
  ];

  if (!results.every(Boolean)) {
    clearResult("Please correct the highlighted fields.");
    form.querySelector(".invalid input").focus();
    return;
  }

  const principal = Number(amountInput.value);
  const annualRate = Number(rateInput.value);
  const tenure = Number(tenureInput.value);
  const months = tenureUnit.value === "years" ? tenure * 12 : tenure;

  const emi = calculateEmi(principal, annualRate, months);
  const totalAmount = emi * months; // uses the unrounded EMI
  const totalInterest = totalAmount - principal;

  emiValue.textContent = rupees.format(emi);
  totalInterestValue.textContent = rupees.format(Math.max(0, totalInterest));
  totalAmountValue.textContent = rupees.format(totalAmount);
  resultNote.textContent = `Payable over ${months} monthly instalment${months === 1 ? "" : "s"}.`;
});

// Clear a field's error as soon as the user edits it
[amountInput, rateInput, tenureInput].forEach(function (input) {
  input.addEventListener("input", function () {
    setError(input, "");
    clearResult();
  });
});

tenureUnit.addEventListener("change", function () {
  setError(tenureInput, "");
  clearResult();
});

// The reset button clears the inputs itself; we clear errors and results
form.addEventListener("reset", function () {
  [amountInput, rateInput, tenureInput].forEach(function (input) {
    setError(input, "");
  });
  clearResult();
});
