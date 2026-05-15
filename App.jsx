import BookingForm from "./components/BookingForm/BookingForm";

/**
 * App – Root component for the Little Lemon reservation app.
 *
 * In a full project you would add routing (React Router), a nav bar,
 * a hero section, etc. here. For this assignment the BookingForm is
 * the primary deliverable so we keep App simple.
 */
export default function App() {
  function handleBookingSuccess(bookingData) {
    // In a real app you would POST bookingData to your API here.
    console.log("Booking confirmed:", bookingData);
  }

  return (
    <main>
      <BookingForm onSubmitSuccess={handleBookingSuccess} />
    </main>
  );
}
