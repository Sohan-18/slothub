import { NextRequest, NextResponse } from 'next/server';
import { getAllResources, mockResources } from '@/db/mockData';

// GET all resources or filter by type
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const type = searchParams.get('type') || '';
  
  try {
    let resources = getAllResources();
    
    if (type) {
      resources = resources.filter(resource => resource.type === type);
    }
    
    return NextResponse.json(resources);
  } catch (error) {
    console.error('Error fetching resources:', error);
    return NextResponse.json(
      { error: 'Failed to fetch resources' },
      { status: 500 }
    );
  }
}

// POST a new resource
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, type, capacity, location } = body;
    
    if (!name || !type) {
      return NextResponse.json(
        { error: 'Name and type are required' },
        { status: 400 }
      );
    }
    
    // Add to mock data
    const newResource = {
      id: mockResources.length + 1,
      name,
      description,
      type,
      capacity,
      location,
      created_at: new Date().toISOString()
    };
    
    mockResources.push(newResource);
    
    return NextResponse.json({ 
      message: 'Resource created successfully', 
      id: newResource.id 
    });
  } catch (error) {
    console.error('Error creating resource:', error);
    return NextResponse.json(
      { error: 'Failed to create resource' },
      { status: 500 }
    );
  }
}
