# SlotHub - Unified Booking & Waitlist System

SlotHub is a comprehensive booking and waitlist system designed for educational institutions. It allows students and staff to book rooms, labs, equipment, and office hours with instructors.

## Features

- **Authentication:** Email + password auth with role-based access control
- **Resource Management:** Create and manage different types of resources (rooms, labs, equipment)
- **Booking System:** Book resources with time slots and capacity management
- **Waitlist System:** Automatically promote users from the waitlist when spots become available
- **Calendar View:** Weekly calendar view for resource availability
- **Admin Dashboard:** Monitor resource utilization and manage bookings

## Tech Stack

- **Frontend:** Next.js (App Router) with React and TypeScript
- **Backend:** Next.js API Routes with Express integration
- **Database:** MySQL for data storage
- **Authentication:** NextAuth.js for secure authentication
- **Styling:** TailwindCSS for responsive design

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- MySQL Database

### Installation

1. Clone the repository
   ```
   git clone https://github.com/your-username/slothub.git
   cd slothub
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Set up environment variables
   - Copy `.env.local.example` to `.env.local`
   - Update the values with your database credentials and NextAuth secret

4. Set up database
   - Create a MySQL database named `slothub`
   - Run the SQL script in `db/schema.sql` to create tables and sample data

5. Run the development server
   ```
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

- `/app` - Next.js App Router pages and layouts
- `/app/api` - API routes for backend functionality
- `/db` - Database connection and schema
- `/components` - Reusable UI components
- `/types` - TypeScript type definitions
- `/public` - Static assets

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Developed as a college project at IIIT Gwalior
