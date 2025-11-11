import { NextResponse } from 'next/server';

// In-memory storage for demo purposes
let bookings = [];
let bookingIdCounter = 1;

export async function GET() {
  return NextResponse.json(bookings);
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.hotelId || !body.guestName || !body.checkInDate || !body.checkOutDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Create new booking
    const newBooking = {
      id: `booking_${bookingIdCounter++}`,
      ...body,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    
    return NextResponse.json(
      { 
        message: 'Booking created successfully',
        booking: newBooking 
      },
      { status: 201 }
    );
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Error creating booking' },
      { status: 500 }
    );
  }
}
