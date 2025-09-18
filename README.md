# MiniCRM - Mobile Customer Relationship Management App

A modern React Native mobile app built with Expo, TypeScript, and Redux Toolkit for managing customers and leads.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS) or Android Studio (for Android)

### Installation & Setup
```bash
# Install dependencies
npm install

# Start the mock API server
npm run server

# Start the Expo development server
npm start

# Or run both server and app together
npm run dev

# Run tests
npm test
```

## 📱 How to Use the App

### 1. Authentication

#### Login
- **Email**: `admin@example.com` (Admin user)
- **Password**: Any password (demo mode)
- **Email**: `user@example.com` (Regular user)
- **Password**: Any password (demo mode)

The app will automatically log you in and redirect to the dashboard.

#### Register
- Fill in your name, email, and password
- Click "Register" to create a new account
- You'll be redirected back to the login screen

### 2. Dashboard

The dashboard provides an overview of your leads:
- **Leads by Status**: Visual breakdown of leads (New, Contacted, Converted, Lost)
- **Total Lead Value**: Sum of all lead values
- **Quick Statistics**: Count of leads in each status

### 3. Customer Management

#### Viewing Customers
- Navigate to the "Customers" tab
- See a list of all customers
- Use the search bar to filter by name or email
- Tap on a customer to view details

#### Customer Details
- View customer information (name, email, phone, company)
- See associated leads count
- Navigate to leads for this specific customer

#### Adding Customers (Admin Only)
- Tap the "+" floating action button (Admin users only)
- Fill in customer details
- Save to add to your customer list

### 4. Lead Management

#### Viewing Leads
- Navigate to the "Leads" tab
- See all leads or filter by customer
- Use status filters (All, New, Contacted, Converted, Lost)
- Tap on a lead for more details

#### Adding Leads (Admin Only)
- Tap the "+" floating action button (Admin users only)
- Fill in lead details:
  - **Title**: Lead name/description
  - **Description**: Additional details
  - **Status**: Current lead status
  - **Value**: Lead value in dollars
- Save to add to your leads

#### Lead Statuses
- **New**: Recently created leads
- **Contacted**: Leads you've reached out to
- **Converted**: Successfully converted leads
- **Lost**: Leads that didn't convert

### 5. Navigation

#### Bottom Tab Navigation
- **Dashboard**: Overview and statistics
- **Customers**: Customer management
- **Leads**: Lead management

#### Stack Navigation
- **Login/Register**: Authentication screens
- **Customer Details**: Individual customer view
- **Lead Form**: Add/edit leads
- **Leads by Customer**: Filtered lead view

## 🔐 User Roles

### Admin Users
- Full access to all features
- Can add/edit customers and leads
- Can view all statistics and data
- Access to floating action buttons

### Regular Users
- View-only access to customers and leads
- Can view dashboard statistics
- Cannot add or edit data
- Limited to read-only operations

## 🛠 Technical Features

### State Management
- **Redux Toolkit**: Centralized state management
- **Persistent Storage**: Login tokens saved automatically
- **Real-time Updates**: UI updates when data changes

### Data Management
- **Mock API**: json-server provides REST API endpoints
- **Token Authentication**: Secure API calls with Bearer tokens
- **Error Handling**: Automatic token refresh and error management

### UI/UX
- **Material Design**: React Native Paper components
- **Dark/Light Theme**: Automatic theme switching
- **Responsive Design**: Works on all screen sizes
- **Form Validation**: Real-time form validation with Yup

## 📊 Data Structure

### Customers
```typescript
{
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
}
```

### Leads
```typescript
{
  id: number;
  customerId: number;
  title: string;
  description?: string;
  status: 'New' | 'Contacted' | 'Converted' | 'Lost';
  value: number;
  createdAt: string;
}
```

## 🔧 Development

### Project Structure
```
src/
├── components/          # Reusable UI components
├── navigation/          # Navigation configuration
├── screens/            # Screen components
│   ├── auth/           # Login/Register screens
│   ├── customers/      # Customer management
│   ├── leads/          # Lead management
│   └── dashboard/      # Dashboard screen
├── services/           # API and storage services
├── store/              # Redux store and slices
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

### Available Scripts
- `npm start`: Start Expo development server
- `npm run android`: Run on Android device/emulator
- `npm run ios`: Run on iOS simulator
- `npm run web`: Run in web browser
- `npm run server`: Start mock API server
- `npm run dev`: Start both server and app
- `npm test`: Run test suite

## 🐛 Troubleshooting

### Common Issues
1. **App won't start**: Make sure you've run `npm install` first
2. **API errors**: Ensure the mock server is running (`npm run server`)
3. **Login issues**: Use the provided demo credentials
4. **Build errors**: Clear cache with `npm start --reset-cache`

### Getting Help
- Check the console for error messages
- Ensure all dependencies are installed
- Verify the mock server is running on port 3001
- Check that your device/simulator is connected

## 🚀 Next Steps

This app is ready for:
- Real API integration
- Push notifications
- Offline data sync
- Advanced reporting
- User management
- Custom themes

Enjoy using your MiniCRM app! 🎉

