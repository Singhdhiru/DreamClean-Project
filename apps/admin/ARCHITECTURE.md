# Client Architecture - Monorepo Structure

This document outlines the new monorepo-like architecture for the client application.

## 📁 Project Structure

```
packages/client/src/
├── apps/                    # Application modules
│   ├── main/               # Main website application
│   │   ├── layouts/        # Main app layouts
│   │   ├── MainApp.jsx     # Main app router
│   │   └── index.js        # Main app exports
│   └── admin/              # Admin application
│       ├── components/     # Admin-specific components
│       ├── context/        # Admin-specific context
│       ├── layouts/        # Admin layouts
│       ├── AdminApp.jsx    # Admin app router
│       └── index.js        # Admin app exports
├── shared/                 # Shared utilities and components
│   ├── components/         # Reusable UI components
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── constants/         # Application constants
│   ├── api/               # API client and endpoints
│   └── index.js           # Shared exports
├── features/              # Feature-based modules (future)
│   ├── home/
│   ├── about/
│   ├── contact/
│   └── maid-registration/
├── components/            # Legacy components (to be migrated)
├── layouts/              # Legacy layouts (deprecated)
└── App.jsx               # Root application component
```

## 🏗️ Architecture Principles

### 1. **App-Based Organization**
- Each major application area has its own module
- Complete separation of concerns between main site and admin
- Independent routing and state management

### 2. **Shared Resources**
- Common components, hooks, and utilities in `shared/`
- Centralized API client with interceptors
- Consistent constants and configuration

### 3. **Feature-Based Structure** (Future)
- Individual features can be developed independently
- Easy to extract into separate packages if needed
- Clear boundaries and dependencies

## 🔧 Key Components

### Apps Structure

#### Main App (`apps/main/`)
- **Purpose**: Public-facing website
- **Features**: Home, About, Contact, FAQ, Maid Registration
- **Layout**: Includes footer and main navigation
- **Context**: No authentication required

#### Admin App (`apps/admin/`)
- **Purpose**: Administrative interface
- **Features**: Login, Dashboard, Management tools
- **Layout**: Clean admin interface without main site elements
- **Context**: Requires authentication

### Shared Resources (`shared/`)

#### Components
- `LoadingSpinner` - Reusable loading indicator
- `ErrorMessage` - Consistent error display
- `SuccessMessage` - Success feedback component
- `Button`, `Input`, `Modal` - Form components

#### Hooks
- `useTheme` - Dark/light mode management
- `useLocalStorage` - Local storage abstraction
- `useScrollPosition` - Scroll position tracking

#### API
- `apiClient` - Configured Axios instance
- `adminAPI` - Admin-specific endpoints
- `maidsAPI` - Maid management endpoints
- `bookingsAPI` - Booking management endpoints

#### Utils
- Theme management functions
- Token utilities
- Validation helpers
- Date formatting
- Navigation utilities

## 🚀 Benefits

### 1. **Scalability**
- Easy to add new apps or features
- Clear separation prevents conflicts
- Modular architecture supports team development

### 2. **Maintainability**
- Shared code reduces duplication
- Consistent patterns across applications
- Easy to locate and modify functionality

### 3. **Reusability**
- Shared components work across all apps
- Common hooks and utilities
- Centralized API management

### 4. **Testing**
- Isolated modules are easier to test
- Shared utilities can be tested independently
- Clear boundaries for unit and integration tests

## 📋 Migration Strategy

### Phase 1: ✅ Complete
- [x] Create new structure
- [x] Move admin components to `apps/admin/`
- [x] Create shared utilities and components
- [x] Update routing structure

### Phase 2: Future
- [ ] Migrate remaining components to feature modules
- [ ] Extract business logic to custom hooks
- [ ] Implement comprehensive testing
- [ ] Add TypeScript support

### Phase 3: Future
- [ ] Consider extracting apps to separate packages
- [ ] Implement micro-frontend architecture if needed
- [ ] Add build optimization for individual apps

## 🔄 Usage Examples

### Importing Shared Resources
```javascript
// Import shared components
import { LoadingSpinner, ErrorMessage } from '../../../shared/components'

// Import shared hooks
import { useTheme, useLocalStorage } from '../../../shared/hooks'

// Import shared utilities
import { ROUTES, API_BASE_URL } from '../../../shared/constants'
import { formatDate, validateEmail } from '../../../shared/utils'

// Import API functions
import { adminAPI, maidsAPI } from '../../../shared/api'
```

### Adding New Features
1. Create feature module in `features/`
2. Use shared components and utilities
3. Add routes to appropriate app
4. Export from feature index file

### Creating New Apps
1. Create app directory in `apps/`
2. Follow existing app structure
3. Add routing to main `App.jsx`
4. Use shared resources for consistency

## 🎯 Best Practices

1. **Always use shared components** when possible
2. **Keep apps independent** - avoid cross-app imports
3. **Use constants** instead of hardcoded values
4. **Follow naming conventions** for consistency
5. **Document new features** and architectural decisions