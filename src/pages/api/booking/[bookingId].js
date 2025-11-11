import { NextResponse } from 'next/server';

// In-memory storage for demo purposes
let bookings = [];

export async function GET(request, { params }) {
  const { bookingId } = params;
  
  // Find the booking
  const booking = bookings.find(b => b.id === bookingId);
  
  if (!booking) {
    return NextResponse.json(
      { error: 'Booking not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(booking);
}

export async function DELETE(request, { params }) {
  const { bookingId } = params;
  
  const index = bookings.findIndex(b => b.id === bookingId);
  
  if (index === -1) {
    return NextResponse.json(
      { error: 'Booking not found' },
      { status: 404 }
    );
  }
  
  // Remove the booking
  const [deletedBooking] = bookings.splice(index, 1);
  
  return NextResponse.json({
    message: 'Booking cancelled successfully',
    booking: deletedBooking
  });
}
