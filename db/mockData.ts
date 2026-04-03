// Mock data store for testing without MySQL
import bcrypt from 'bcryptjs';

// Pre-hashed passwords for testing:
// admin123 -> $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
// staff123 -> $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy  
// student123 -> $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'ADMIN' | 'STAFF' | 'STUDENT';
  created_at: string;
}

export interface Resource {
  id: number;
  name: string;
  description: string;
  type: 'ROOM' | 'LAB' | 'EQUIPMENT';
  capacity: number;
  location: string;
  created_at: string;
}

export interface Booking {
  id: number;
  user_id: number;
  resource_id: number;
  booking_date: string;
  start_time: string;
  end_time: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  created_at: string;
}

// Mock database tables
export const mockUsers: User[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@slothub.com',
    password: '$2a$10$NfJJdzuEmpT/ZRASaYhwQe/PSHV3cGsiMW1KUB/jdspd3BllByRIu', // admin123
    role: 'ADMIN',
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Staff User', 
    email: 'staff@slothub.com',
    password: '$2a$10$xcqD71vIlBnXp69q/Pyto.Xl379EQbsXxkzoQXN/r1GMB4hKjWUk.', // staff123
    role: 'STAFF',
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    name: 'Student User',
    email: 'student@slothub.com', 
    password: '$2a$10$Ztb2Ek8rjV2W7KMUgI14ze9fEvhqD25w5FsHCRIYUdRdBERdB7x3a', // student123
    role: 'STUDENT',
    created_at: new Date().toISOString()
  }
];

export const mockResources: Resource[] = [
  {
    id: 1,
    name: 'Computer Lab 101',
    description: 'Main computer lab with 30 workstations',
    type: 'LAB',
    capacity: 30,
    location: 'Main Building, Floor 1',
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Conference Room A',
    description: 'Small meeting room with projector', 
    type: 'ROOM',
    capacity: 10,
    location: 'Admin Building, Floor 2',
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    name: 'Physics Lab',
    description: 'Laboratory with equipment for physics experiments',
    type: 'LAB', 
    capacity: 25,
    location: 'Science Building, Floor 3',
    created_at: new Date().toISOString()
  },
  {
    id: 4,
    name: 'Digital Camera',
    description: 'Professional DSLR Camera',
    type: 'EQUIPMENT',
    capacity: 1,
    location: 'Media Center',
    created_at: new Date().toISOString()
  }
];

export const mockBookings: Booking[] = [];

// Helper functions for mock database operations
export const findUserByEmail = (email: string): User | undefined => {
  return mockUsers.find(user => user.email === email);
};

export const findUserById = (id: number): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const addUser = (userData: Omit<User, 'id' | 'created_at'>): User => {
  const newUser: User = {
    ...userData,
    id: mockUsers.length + 1,
    created_at: new Date().toISOString()
  };
  mockUsers.push(newUser);
  return newUser;
};

export const getAllResources = (): Resource[] => {
  return mockResources;
};

export const getResourceById = (id: number): Resource | undefined => {
  return mockResources.find(resource => resource.id === id);
};

export const getBookingsByUserId = (userId: number): Booking[] => {
  return mockBookings.filter(booking => booking.user_id === userId);
};

export const getAllBookings = (): Booking[] => {
  return mockBookings;
};

export const addBooking = (bookingData: Omit<Booking, 'id' | 'created_at'>): Booking => {
  const newBooking: Booking = {
    ...bookingData,
    id: mockBookings.length + 1,
    created_at: new Date().toISOString()
  };
  mockBookings.push(newBooking);
  return newBooking;
};
