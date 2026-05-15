/**
 * BookingForm.test.js
 * Unit tests for the Little Lemon BookingForm component.
 *
 * Run with:  npm test
 *
 * Test Strategy
 * ─────────────
 * 1. Rendering – form fields are present and accessible.
 * 2. Validation – meaningful error messages appear for invalid / empty inputs.
 * 3. Submission – a fully filled form triggers the success state (and the
 *    optional onSubmitSuccess callback).
 * 4. Accessibility – ARIA attributes are correctly applied.
 */

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "./BookingForm";

// ── Helper: fill every field with valid data ───────────────────────────────
async function fillValidForm(user) {
  await user.type(screen.getByLabelText(/date/i), "2099-12-31");
  await user.selectOptions(screen.getByLabelText(/time/i), "7:00 PM");
  await user.clear(screen.getByLabelText(/number of guests/i));
  await user.type(screen.getByLabelText(/number of guests/i), "4");
  await user.selectOptions(screen.getByLabelText(/occasion/i), "Birthday");
}

// ── 1. Rendering ──────────────────────────────────────────────────────────
describe("BookingForm – rendering", () => {
  test("renders all four form fields", () => {
    render(<BookingForm />);

    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test("renders the submit button", () => {
    render(<BookingForm />);
    expect(screen.getByRole("button", { name: /confirm reservation/i })).toBeInTheDocument();
  });

  test("renders the form heading", () => {
    render(<BookingForm />);
    expect(screen.getByRole("heading", { name: /book your experience/i })).toBeInTheDocument();
  });
});

// ── 2. Validation – empty form ────────────────────────────────────────────
describe("BookingForm – validation on empty submit", () => {
  test("shows error messages when the form is submitted empty", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    // All four required-field errors must appear
    expect(await screen.findByText(/please select a reservation date/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a time slot/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter the number of guests/i)).toBeInTheDocument();
    expect(screen.getByText(/please select an occasion/i)).toBeInTheDocument();
  });

  test("does NOT navigate to the success screen when the form is invalid", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(screen.queryByText(/reservation confirmed/i)).not.toBeInTheDocument();
  });
});

// ── 3. Validation – specific field rules ─────────────────────────────────
describe("BookingForm – field-level validation rules", () => {
  test("shows an error when guest count is 0", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/number of guests/i), "0");
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(await screen.findByText(/at least 1/i)).toBeInTheDocument();
  });

  test("shows an error when guest count exceeds 20", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/number of guests/i), "25");
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(await screen.findByText(/maximum of 20 guests/i)).toBeInTheDocument();
  });

  test("clears a field's error once the user corrects it", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    // Trigger validation
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));
    expect(await screen.findByText(/please enter the number of guests/i)).toBeInTheDocument();

    // Correct the field
    await user.type(screen.getByLabelText(/number of guests/i), "3");
    expect(screen.queryByText(/please enter the number of guests/i)).not.toBeInTheDocument();
  });
});

// ── 4. Submission ─────────────────────────────────────────────────────────
describe("BookingForm – successful submission", () => {
  test("shows the success screen after a valid form is submitted", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(await screen.findByText(/reservation confirmed/i)).toBeInTheDocument();
  });

  test("calls onSubmitSuccess callback with the correct booking data", async () => {
    const mockCallback = jest.fn();
    render(<BookingForm onSubmitSuccess={mockCallback} />);
    const user = userEvent.setup();

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    await waitFor(() => expect(mockCallback).toHaveBeenCalledTimes(1));
    const callArg = mockCallback.mock.calls[0][0];
    expect(callArg).toMatchObject({
      guests:   "4",
      time:     "7:00 PM",
      occasion: "Birthday",
    });
  });

  test("does NOT call onSubmitSuccess when the form has errors", async () => {
    const mockCallback = jest.fn();
    render(<BookingForm onSubmitSuccess={mockCallback} />);
    const user = userEvent.setup();

    // Submit without filling anything
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(mockCallback).not.toHaveBeenCalled();
  });

  test("'Make Another Booking' button resets the form", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));
    expect(await screen.findByText(/reservation confirmed/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /make another booking/i }));
    expect(screen.getByRole("button", { name: /confirm reservation/i })).toBeInTheDocument();
  });
});

// ── 5. Accessibility ──────────────────────────────────────────────────────
describe("BookingForm – accessibility", () => {
  test("form inputs have aria-required='true'", () => {
    render(<BookingForm />);
    expect(screen.getByLabelText(/date/i)).toHaveAttribute("aria-required", "true");
    expect(screen.getByLabelText(/time/i)).toHaveAttribute("aria-required", "true");
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("aria-required", "true");
    expect(screen.getByLabelText(/occasion/i)).toHaveAttribute("aria-required", "true");
  });

  test("invalid fields get aria-invalid='true' after a failed submit", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    await waitFor(() => {
      expect(screen.getByLabelText(/date/i)).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByLabelText(/time/i)).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByLabelText(/occasion/i)).toHaveAttribute("aria-invalid", "true");
    });
  });

  test("error messages are linked to their inputs via aria-describedby", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    await waitFor(() => {
      const dateInput = screen.getByLabelText(/date/i);
      const describedById = dateInput.getAttribute("aria-describedby");
      expect(describedById).toBeTruthy();
      expect(document.getElementById(describedById)).toBeInTheDocument();
    });
  });

  test("success section has role='status' for screen reader announcements", async () => {
    render(<BookingForm />);
    const user = userEvent.setup();

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(await screen.findByRole("status")).toBeInTheDocument();
  });
});
