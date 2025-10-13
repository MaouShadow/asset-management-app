# Asset Management App

A comprehensive web application for managing company assets, built with Next.js, TypeScript, Prisma, and PostgreSQL. This application allows administrators and users to track, allocate, and maintain assets efficiently.

## Features

### User Management
- **Authentication**: Secure login system using NextAuth.js
- **Role-based Access**: Admin and User roles with different permissions
- **User Registration**: Admin can add new users

### Asset Management
- **Asset Inventory**: Add, view, and delete assets
- **Asset Details**: Name, description, location, and status tracking
- **Status Tracking**: Available, Allocated, Under Repair

### Allocation System
- **Asset Allocation**: Admin can allocate available assets to users
- **Allocation Tracking**: View allocation history with dates
- **Return Assets**: Users can return allocated assets

### Repair Management
- **Report Repairs**: All users can report asset repairs
- **Repair Assignment**: Admin can assign repairs to users
- **Repair Tracking**: Track repair status (Pending, In Progress, Completed)

### Dashboard
- **Overview**: Statistics on total assets, active allocations, and pending repairs
- **Tabbed Interface**: Organized sections for Assets, Allocations, Repairs, and Admin panel
- **Responsive Design**: Works on desktop and mobile devices

## Requirements

- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher (comes with Node.js)
- **PostgreSQL**: Version 13 or higher
- **Git**: For version control

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd asset-management-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up the database**:
   - Create a PostgreSQL database
   - Copy `.env.local.example` to `.env.local` and configure your database URL:
     ```
     DATABASE_URL="postgresql://username:password@localhost:5432/asset_management"
     NEXTAUTH_SECRET="your-secret-key-here"
     NEXTAUTH_URL="http://localhost:3000"
     ```

4. **Run database migrations**:
   ```bash
   npx prisma migrate dev
   ```

5. **Seed the database** (optional):
   ```bash
   npx prisma db seed
   ```

## Running the Application

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

3. **Login** with the default admin account:
   - Email: admin@example.com
   - Password: admin123

## Usage

### For Users
1. **Login** with your credentials
2. **View Assets**: Browse available assets in the Assets tab
3. **View Allocations**: Check your allocated assets in the Allocations tab
4. **Report Repairs**: Submit repair requests for assets in the Repairs tab

### For Administrators
1. **Login** with admin credentials
2. **Manage Assets**: Add new assets, view all assets, delete assets
3. **Allocate Assets**: Assign available assets to users
4. **Manage Repairs**: Assign repair tasks to users, mark repairs as completed
5. **User Management**: Add new users with appropriate roles

### Dashboard Tabs
- **Overview**: Quick statistics and metrics
- **Assets**: Complete asset inventory
- **Allocations**: Current and historical allocations
- **Repairs**: Repair requests and assignments
- **Admin**: Administrative functions (admin only)

## API Endpoints

The application provides RESTful API endpoints:

### Assets
- `GET /api/assets` - Get all assets
- `POST /api/assets` - Create new asset (admin)
- `DELETE /api/assets/[id]` - Delete asset (admin)

### Allocations
- `GET /api/allocations` - Get all allocations
- `POST /api/allocations` - Create allocation (admin)
- `PUT /api/allocations/[id]` - Return asset

### Repairs
- `GET /api/repairs` - Get all repairs
- `POST /api/repairs` - Report repair
- `PUT /api/repairs/[id]` - Update repair status/assignment (admin)

### Users
- `GET /api/users` - Get all users (admin)
- `POST /api/users` - Create user (admin)

## Database Schema

The application uses the following main entities:

- **User**: id, email, name, password, role
- **Asset**: id, name, description, status, location
- **Allocation**: id, userId, assetId, allocatedAt, returnedAt
- **Repair**: id, assetId, description, status, assignedTo

## Technologies Used

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Icons**: Heroicons

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Database Management
- `npx prisma studio` - Open Prisma Studio for database management
- `npx prisma migrate dev` - Run migrations
- `npx prisma generate` - Generate Prisma client

## Deploy on Vercel

### Prerequisites
- A Vercel account
- A PostgreSQL database (you can use services like Neon, Supabase, or Vercel Postgres)

### Deployment Steps

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**:
   In your Vercel project settings, add these environment variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NEXTAUTH_SECRET`: A random secret string (generate one with `openssl rand -base64 32`)
   - `NEXTAUTH_URL`: Your Vercel domain (e.g., `https://your-app.vercel.app`)

4. **Database Setup**:
   - Run Prisma migrations on your database:
     ```bash
     npx prisma migrate deploy
     ```
   - Optionally seed the database:
     ```bash
     npx prisma db seed
     ```

5. **Deploy**:
   - Vercel will automatically build and deploy your app
   - Your app will be available at the generated Vercel URL

### Troubleshooting Vercel Deployment

If you encounter build errors on Vercel:

1. **Prisma Client Issues**:
   - The `postinstall` script in `package.json` ensures Prisma client is generated
   - Make sure your `DATABASE_URL` is correctly set in Vercel environment variables

2. **bcryptjs Issues**:
   - The `next.config.ts` includes `serverComponentsExternalPackages` to handle bcryptjs
   - If issues persist, you might need to use a different hashing library like `argon2`

3. **Build Failures**:
   - Check Vercel build logs for specific errors
   - Ensure all dependencies are listed in `package.json`
   - Make sure your Node.js version matches (currently set to 20.x in `vercel.json`)

4. **Database Connection**:
   - Ensure your database allows connections from Vercel's IP ranges
   - Use connection pooling if available (e.g., `pgbouncer` for PostgreSQL)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
