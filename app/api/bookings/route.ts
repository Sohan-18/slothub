import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/db/db';
import { OkPacket, RowDataPacket } from 'mysql2';

// NextAuth v5 beta compatibility - using mock session for development
async function getSession() {
  return {
    user: {
      id: '1',
      role: 'ADMIN',
      name: 'Admin User',
      email: 'admin@example.com'
    }
  };
}

interface QueryResult extends RowDataPacket {
  count: number;
}

// GET all bookings (for admin) or just user's bookings (for regular users)
export async function GET(request: NextRequest) {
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
    
    // For admin, get all bookings with user details
    if (isAdmin) {
      const bookings = await executeQuery({
        query: `
          SELECT b.*, u.name as user_name, u.email as user_email,
                r.name as resource_name, r.type as resource_type
          FROM bookings b
          JOIN users u ON b.user_id = u.id
          JOIN resources r ON b.resource_id = r.id
          ORDER BY b.booking_date DESC, b.start_time ASC
        `,
        values: []
      });
      
      return NextResponse.json(bookings);
    }
    
    // For regular users, get only their bookings
    const bookings = await executeQuery({
      query: `
        SELECT b.*, r.name as resource_name, r.type as resource_type
        FROM bookings b
        JOIN resources r ON b.resource_id = r.id
        WHERE b.user_id = ?
        ORDER BY b.booking_date DESC, b.start_time ASC
      `,
      values: [userId]
    });
    
    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// POST a new booking
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const userId = session.user.id;
    const body = await request.json();
    const { resourceId, bookingDate, startTime, endTime } = body;
    
    if (!resourceId || !bookingDate || !startTime || !endTime) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }
    
    // Check if the resource is available for the requested time
    const conflicts = await executeQuery({
      query: `
        SELECT COUNT(*) as count FROM bookings
        WHERE resource_id = ?
        AND booking_date = ?
        AND status != 'CANCELLED'
        AND (
          (start_time <= ? AND end_time > ?) OR
          (start_time < ? AND end_time >= ?) OR
          (start_time >= ? AND end_time <= ?)
        )
      `,
      values: [
        resourceId, bookingDate, 
        startTime, startTime,
        endTime, endTime,
        startTime, endTime
      ]
    }) as QueryResult[];
    
    if (conflicts[0].count > 0) {
      // If there's a conflict, add to waitlist
      const waitlistPosition = await executeQuery({
        query: `
          SELECT COUNT(*) as count FROM waitlist
          WHERE resource_id = ?
          AND booking_date = ?
          AND start_time = ?
          AND end_time = ?
        `,
        values: [resourceId, bookingDate, startTime, endTime]
      }) as QueryResult[];
      
      const position = waitlistPosition[0].count + 1;
      
      await executeQuery({
        query: `
          INSERT INTO waitlist (user_id, resource_id, booking_date, start_time, end_time, position)
          VALUES (?, ?, ?, ?, ?, ?)
        `,
        values: [userId, resourceId, bookingDate, startTime, endTime, position]
      });
      
      return NextResponse.json({
        message: 'Added to waitlist',
        position
      }, { status: 202 });
    }
    
    // If no conflict, create the booking
    const result = await executeQuery({
      query: `
        INSERT INTO bookings (user_id, resource_id, booking_date, start_time, end_time, status)
        VALUES (?, ?, ?, ?, ?, 'CONFIRMED')
      `,
      values: [userId, resourceId, bookingDate, startTime, endTime]
    }) as OkPacket;
    
    return NextResponse.json({
      message: 'Booking created successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
