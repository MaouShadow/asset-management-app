# Asset Management App TODO

## Setup Database
1. Set up PostgreSQL database
2. Update `.env.local` with your DATABASE_URL
3. Run `npx prisma migrate dev --name init` to create tables
4. Run `npm run db:seed` to create admin user (email: admin@example.com, password: admin123)

## Run the App
1. `npm run dev`
2. Open http://localhost:3000
3. Login with admin credentials

## Remaining Features to Implement
- [ ] API routes for assets (GET, POST, PUT, DELETE)
- [ ] API routes for allocations (GET, POST, PUT)
- [ ] API routes for repairs (GET, POST, PUT)
- [ ] Pages for viewing/managing assets, allocations, repairs
- [ ] Admin pages for user management, asset management, repair assignment
- [ ] Improve styling and UI components
- [ ] Add form validations
- [ ] Add error handling
- [ ] Add loading states
- [ ] Implement search and filters
- [ ] Add notifications/toasts for actions

## Notes
- Admin user: admin@example.com / admin123
- Users can view allocations, repairs, assets
- Admins can manage everything
- Logout button is in the dashboard header
