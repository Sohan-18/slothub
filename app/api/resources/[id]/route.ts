import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/db/db';
import { OkPacket, RowDataPacket } from 'mysql2';

interface Resource extends RowDataPacket {
  id: number;
  name: string;
  description: string;
  type: 'ROOM' | 'LAB' | 'EQUIPMENT';
  capacity: number;
  location: string;
}

interface Availability extends RowDataPacket {
  id: number;
  resource_id: number;
  day_of_week: number;
  start_time: string;
  end_time: string;
}

// GET a single resource by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    // Fetch the resource
    const resources = await executeQuery({
      query: "SELECT * FROM resources WHERE id = ?",
      values: [id]
    }) as Resource[];
    
    if (!resources || resources.length === 0) {
      return NextResponse.json(
        { error: 'Resource not found' },
        { status: 404 }
      );
    }
    
    const resource = resources[0];
    
    // Fetch the availability for this resource
    const availability = await executeQuery({
      query: "SELECT * FROM availability WHERE resource_id = ? ORDER BY day_of_week, start_time",
      values: [id]
    }) as Availability[];
    
    // Return the resource with its availability
    return NextResponse.json({
      ...resource,
      availability: availability || []
    });
  } catch (error) {
    console.error(`Error fetching resource with ID ${id}:`, error);
    return NextResponse.json(
      { error: 'Failed to fetch resource' },
      { status: 500 }
    );
  }
}

// PUT to update a resource
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const body = await request.json();
    const { name, description, type, capacity, location } = body;
    
    if (!name || !type) {
      return NextResponse.json(
        { error: 'Name and type are required' },
        { status: 400 }
      );
    }
    
    const result = await executeQuery({
      query: `
        UPDATE resources
        SET name = ?, description = ?, type = ?, capacity = ?, location = ?
        WHERE id = ?
      `,
      values: [name, description, type, capacity, location, id]
    }) as OkPacket;
    
    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'Resource not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Resource updated successfully' });
  } catch (error) {
    console.error(`Error updating resource with ID ${id}:`, error);
    return NextResponse.json(
      { error: 'Failed to update resource' },
      { status: 500 }
    );
  }
}

// DELETE a resource
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const result = await executeQuery({
      query: "DELETE FROM resources WHERE id = ?",
      values: [id]
    }) as OkPacket;
    
    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'Resource not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    console.error(`Error deleting resource with ID ${id}:`, error);
    return NextResponse.json(
      { error: 'Failed to delete resource' },
      { status: 500 }
    );
  }
}
