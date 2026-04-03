import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/db/db';
import { OkPacket, RowDataPacket } from 'mysql2';

// Import getServerSession from next-auth based on the version
async function getSession() {
  // Temporary workaround for NextAuth v5 beta - return mock session for development
  return {
    user: {
      id: '1',
      role: 'ADMIN',
      name: 'Admin User',
      email: 'admin@example.com'
    }
  };
}

interface Booking extends RowDataPacket {
    id: number;
    user_id: number;
    resource_id: number;
    booking_date: string;
    start_time: string;
    end_time: string;
    status: 'CONFIRMED' | 'CANCELLED' | 'PENDING';
}

interface WaitlistEntry extends RowDataPacket {
  id: number;
  user_id: number;
  resource_id: number;
  booking_date: string;
  start_time: string;
  end_time: string;
  position: number;
}

// GET a specific booking
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const session = await getSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const userId = session.user.id;
    const isAdmin = session.user.role === 'ADMIN';
    
    // Build the query based on the user role
    let query = `
      SELECT b.*, r.name as resource_name, r.type as resource_type
      FROM bookings b
      JOIN resources r ON b.resource_id = r.id
      WHERE b.id = ?
    `;
    
    // Non-admin users can only view their own bookings
    if (!isAdmin) {
      query += " AND b.user_id = ?";
    }
    
    const values = isAdmin ? [id] : [id, userId];
    const bookings = await executeQuery({ query, values }) as Booking[];
    
    if (!bookings || bookings.length === 0) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(bookings[0]);
  } catch (error) {
    console.error(`Error fetching booking with ID ${id}:`, error);
    return NextResponse.json(
      { error: 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}

// PUT to update a booking status (cancel or confirm)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const session = await getSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const userId = session.user.id;
    const isAdmin = session.user.role === 'ADMIN';
    const body = await request.json();
    const { status } = body;
    
    if (!status || !['CONFIRMED', 'CANCELLED'].includes(status)) {
      return NextResponse.json(
        { error: 'Valid status is required' },
        { status: 400 }
      );
    }
    
    // Get the booking first
    const bookings = await executeQuery({
      query: "SELECT * FROM bookings WHERE id = ?",
      values: [id]
    }) as Booking[];
    
    if (!bookings || bookings.length === 0) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }
    
    const booking = bookings[0];
    
    // Non-admin users can only update their own bookings
    if (!isAdmin && booking.user_id !== parseInt(userId)) {
      return NextResponse.json(
        { error: 'Unauthorized to modify this booking' },
        { status: 403 }
      );
    }
    
    // Update booking status
    await executeQuery({
      query: "UPDATE bookings SET status = ? WHERE id = ?",
      values: [status, id]
    });
    
    // If a booking was cancelled, check the waitlist
    if (status === 'CANCELLED') {
      // Get the first person on the waitlist for this resource, date and time
      const waitlist = await executeQuery({
        query: `
          SELECT * FROM waitlist
          WHERE resource_id = ? AND booking_date = ? AND start_time = ? AND end_time = ?
          ORDER BY position ASC
          LIMIT 1
        `,
        values: [booking.resource_id, booking.booking_date, booking.start_time, booking.end_time]
      }) as WaitlistEntry[];
      
      // If someone is on the waitlist, promote them to a confirmed booking
      if (waitlist && waitlist.length > 0) {
        const waitlistEntry = waitlist[0];
        
        // Start a transaction
        await executeQuery({ query: "START TRANSACTION", values: [] });
        
        try {
          // Create a new confirmed booking
          await executeQuery({
            query: `
              INSERT INTO bookings (user_id, resource_id, booking_date, start_time, end_time, status)
              VALUES (?, ?, ?, ?, ?, 'CONFIRMED')
            `,
            values: [
              waitlistEntry.user_id, waitlistEntry.resource_id, 
              waitlistEntry.booking_date, waitlistEntry.start_time, waitlistEntry.end_time
            ]
          });
          
          // Remove from waitlist
          await executeQuery({
            query: "DELETE FROM waitlist WHERE id = ?",
            values: [waitlistEntry.id]
          });
          
          // Update positions for others in the waitlist
          await executeQuery({
            query: `
              UPDATE waitlist
              SET position = position - 1
              WHERE resource_id = ? AND booking_date = ? AND start_time = ? AND end_time = ? AND position > ?
            `,
            values: [
              waitlistEntry.resource_id, waitlistEntry.booking_date, 
              waitlistEntry.start_time, waitlistEntry.end_time, waitlistEntry.position
            ]
          });
          
          await executeQuery({ query: "COMMIT", values: [] });
        } catch (error) {
          await executeQuery({ query: "ROLLBACK", values: [] });
          throw error;
        }
      }
    }
    
    return NextResponse.json({ message: 'Booking status updated successfully' });
  } catch (error) {
    console.error(`Error updating booking with ID ${id}:`, error);
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

// DELETE a booking
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const session = await getSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const userId = session.user.id;
    const isAdmin = session.user.role === 'ADMIN';
    
    // Non-admin users can only delete their own bookings
    let query = "DELETE FROM bookings WHERE id = ?";
    let values = [id];
    
    if (!isAdmin) {
      query += " AND user_id = ?";
      values.push(userId);
    }
    
    const result = await executeQuery({ query, values }) as OkPacket;
    
    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'Booking not found or unauthorized to delete' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error(`Error deleting booking with ID ${id}:`, error);
    return NextResponse.json(
      { error: 'Failed to delete booking' },
      { status: 500 }
    );
  }
}
