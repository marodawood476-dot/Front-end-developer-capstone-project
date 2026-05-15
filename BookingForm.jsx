import { useState } from "react";
import "./BookingForm.css";

/**
 * Available time slots for table reservations.
 * Defined outside component to avoid re-creation on every render.
 */
const TIME_SLOTS = [
  "12:00 PM", "12:30 PM", "1:00 PM",  "1:30 PM",
  "2:00 PM",  "2:30 PM",  "6:00 PM",  "6:30 PM",
  "7:00 PM",  "7:30 PM",  "8:00 PM",  "8:30 PM",
  "9:00 PM",
];

const OCCASIONS = ["None", "Birthday", "Anniversary", "Engagement", "Business Dinner", "Other"];

/**
 * Returns today's date in YYYY-MM-DD format for the date input's min attribute.
 */
function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

/**
 * Validates the booking form fields.
 * @param {object} fields - The form field values.
 * @returns {object} - An object mapping field names to error strings (empty string = no error).
 */
function validateFields({ date, time, guests, occasion }) {
  const errors = {};

  if (!date) {
    errors.date = "Please select a reservation date.";
  }

  if (!time) {
    errors.time = "Please select a time slot.";
  }

  const guestCount = Number(guests);
  if (!guests) {
    errors.guests = "Please enter the number of guests.";
  } else if (!Number.isInteger(guestCount) || guestCount < 1) {
    errors.guests = "Number of guests must be at least 1.";
  } else if (guestCount > 20) {
    errors.guests = "We can accommodate a maximum of 20 guests. Please call us for larger groups.";
  }

  if (!occasion) {
    errors.occasion = "Please select an occasion (choose 'None' if not applicable).";
  }

  return errors;
}

/**
 * BookingForm – Table reservation form for Little Lemon restaurant.
 *
 * Props:
 *   onSubmitSuccess {function} – optional callback fired with the booking data after a successful submission.
 */
export default function BookingForm({ onSubmitSuccess }) {
  // ── Form field state ──────────────────────────────────────────────────────
  const [fields, setFields] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: "",
  });

  // ── Validation error state ────────────────────────────────────────────────
  const [errors, setErrors] = useState({});

  // ── Submission state ──────────────────────────────────────────────────────
  const [submitted, setSubmitted] = useState(false);

  // ── Handlers ──────────────────────────────────────────────────────────────

  /**
   * Generic change handler – updates the matching field and clears its error.
   */
  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as soon as the user starts correcting it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  /**
   * Validates on submit; shows errors or fires the success callback.
   */
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validateFields(fields);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Move focus to the first field with an error for accessibility
      const firstErrorField = Object.keys(newErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    // ── Successful submission ────────────────────────────────────────────
    setErrors({});
    setSubmitted(true);
    if (typeof onSubmitSuccess === "function") {
      onSubmitSuccess(fields);
    }
  }

  /** Resets the form so the user can make another booking. */
  function handleReset() {
    setFields({ date: "", time: "", guests: "", occasion: "" });
    setErrors({});
    setSubmitted(false);
  }

  // ── Success screen ────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <section className="lemon-booking-success" role="status" aria-live="polite">
        <div className="success-icon" aria-hidden="true">🍋</div>
        <h2>Reservation Confirmed!</h2>
        <p>
          We look forward to welcoming you on{" "}
          <strong>{fields.date}</strong> at <strong>{fields.time}</strong> for{" "}
          <strong>{fields.guests}</strong> guest{fields.guests !== "1" ? "s" : ""}.
          {fields.occasion !== "None" && (
            <> We'll make your <strong>{fields.occasion}</strong> extra special.</>
          )}
        </p>
        <button className="btn-primary" onClick={handleReset}>
          Make Another Booking
        </button>
      </section>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────
  return (
    <section className="lemon-booking-wrapper">
      {/* Section heading – visible and used as the form's accessible label */}
      <header className="booking-header">
        <span className="booking-eyebrow">Reserve a Table</span>
        <h2 id="booking-form-title">Book Your Experience</h2>
        <p className="booking-subtitle">
          Fill in your details below and we'll have your table ready.
        </p>
      </header>

      {/* aria-labelledby links the form to its visible heading */}
      <form
        className="lemon-booking-form"
        onSubmit={handleSubmit}
        aria-labelledby="booking-form-title"
        noValidate /* we handle validation ourselves */
      >
        <fieldset className="form-fieldset">
          <legend className="sr-only">Reservation Details</legend>

          {/* ── Date ──────────────────────────────────────────────── */}
          <div className={`form-group ${errors.date ? "has-error" : ""}`}>
            <label htmlFor="date">
              Date <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={fields.date}
              min={getTodayString()}
              onChange={handleChange}
              aria-required="true"
              aria-describedby={errors.date ? "date-error" : undefined}
              aria-invalid={!!errors.date}
            />
            {errors.date && (
              <span id="date-error" className="error-msg" role="alert">
                {errors.date}
              </span>
            )}
          </div>

          {/* ── Time ──────────────────────────────────────────────── */}
          <div className={`form-group ${errors.time ? "has-error" : ""}`}>
            <label htmlFor="time">
              Time <span className="required" aria-hidden="true">*</span>
            </label>
            <select
              id="time"
              name="time"
              value={fields.time}
              onChange={handleChange}
              aria-required="true"
              aria-describedby={errors.time ? "time-error" : undefined}
              aria-invalid={!!errors.time}
            >
              <option value="">— Select a time —</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.time && (
              <span id="time-error" className="error-msg" role="alert">
                {errors.time}
              </span>
            )}
          </div>

          {/* ── Number of Guests ──────────────────────────────────── */}
          <div className={`form-group ${errors.guests ? "has-error" : ""}`}>
            <label htmlFor="guests">
              Number of Guests <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              type="number"
              id="guests"
              name="guests"
              value={fields.guests}
              min="1"
              max="20"
              placeholder="1 – 20"
              onChange={handleChange}
              aria-required="true"
              aria-describedby={errors.guests ? "guests-error" : "guests-hint"}
              aria-invalid={!!errors.guests}
            />
            {!errors.guests && (
              <span id="guests-hint" className="field-hint">
                Maximum 20 guests per booking.
              </span>
            )}
            {errors.guests && (
              <span id="guests-error" className="error-msg" role="alert">
                {errors.guests}
              </span>
            )}
          </div>

          {/* ── Occasion ──────────────────────────────────────────── */}
          <div className={`form-group ${errors.occasion ? "has-error" : ""}`}>
            <label htmlFor="occasion">
              Occasion <span className="required" aria-hidden="true">*</span>
            </label>
            <select
              id="occasion"
              name="occasion"
              value={fields.occasion}
              onChange={handleChange}
              aria-required="true"
              aria-describedby={errors.occasion ? "occasion-error" : undefined}
              aria-invalid={!!errors.occasion}
            >
              <option value="">— Select an occasion —</option>
              {OCCASIONS.map((occ) => (
                <option key={occ} value={occ}>
                  {occ}
                </option>
              ))}
            </select>
            {errors.occasion && (
              <span id="occasion-error" className="error-msg" role="alert">
                {errors.occasion}
              </span>
            )}
          </div>
        </fieldset>

        {/* Required-fields legend */}
        <p className="required-note">
          <span className="required" aria-hidden="true">*</span>{" "}
          indicates a required field
        </p>

        <button type="submit" className="btn-primary btn-submit">
          Confirm Reservation
        </button>
      </form>
    </section>
  );
}
