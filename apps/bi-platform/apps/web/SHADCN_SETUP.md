# shadcn/ui Setup & Component Generation Guide

## Setup Complete ✅

Configuration file [`components.json`](components.json) has been created with:
- ✅ TypeScript support
- ✅ React Server Components (RSC)
- ✅ Tailwind CSS integration
- ✅ Path aliases configured
- ✅ CSS variables for theming

## How to Add Components

### Method 1: Add Individual Components

```bash
cd apps/web

# Form components
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add radio-group
npx shadcn-ui@latest add select
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add label
npx shadcn-ui@latest add switch
npx shadcn-ui@latest add slider

# Navigation
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add breadcrumb
npx shadcn-ui@latest add pagination
npx shadcn-ui@latest add navigation-menu
npx shadcn-ui@latest add command
npx shadcn-ui@latest add context-menu
npx shadcn-ui@latest add menubar

# Feedback
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add alert
npx shadcn-ui@latest add alert-dialog
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add skeleton
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add tooltip

# Display
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add table
npx shadcn-ui@latest add accordion
npx shadcn-ui@latest add collapsible
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add scroll-area
npx shadcn-ui@latest add aspect-ratio
npx shadcn-ui@latest add hover-card
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add sheet

# Data
npx shadcn-ui@latest add calendar
npx shadcn-ui@latest add data-table
npx shadcn-ui@latest add form
```

### Method 2: Add Multiple Components at Once

```bash
cd apps/web

# Add all essential components
npx shadcn-ui@latest add checkbox radio-group select textarea label switch slider tabs breadcrumb pagination navigation-menu command toast alert alert-dialog progress skeleton badge tooltip avatar table accordion collapsible separator scroll-area aspect-ratio hover-card popover sheet calendar form
```

## Component Usage Examples

### Button (Already Created)
```tsx
import { Button } from '@/components/ui/button';

<Button variant="default">Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button loading>Loading...</Button>
```

### Input (Already Created)
```tsx
import { Input } from '@/components/ui/input';

<Input 
  label="Email"
  type="email"
  placeholder="Enter email"
  error="Invalid email"
  required
/>
```

### Dialog (Already Created)
```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone.
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

### Form with Validation
```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const LoginForm = () => {
  const form = useForm({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Input
        label="Email"
        {...form.register('email')}
        error={form.formState.errors.email?.message}
      />
      <Input
        label="Password"
        type="password"
        {...form.register('password')}
        error={form.formState.errors.password?.message}
      />
      <Button type="submit" loading={form.formState.isSubmitting}>
        Login
      </Button>
    </form>
  );
};
```

## Component Categories

### ✅ Already Created (6 components)
- Button
- Input
- Card (with Header, Title, Description, Content, Footer)
- Dialog
- Dropdown Menu

### 📦 To Be Added via CLI (40+ components)

#### Form Components (10)
- Checkbox
- Radio Group
- Select
- Textarea
- Label
- Switch
- Slider
- Date Picker
- Time Picker
- File Upload

#### Navigation (8)
- Tabs
- Breadcrumb
- Pagination
- Navigation Menu
- Sidebar
- Command
- Context Menu
- Menu Bar

#### Feedback (8)
- Toast
- Alert
- Alert Dialog
- Progress
- Spinner
- Skeleton
- Badge
- Tooltip

#### Display (10)
- Avatar
- Table
- Accordion
- Collapsible
- Separator
- Scroll Area
- Aspect Ratio
- Hover Card
- Popover
- Sheet

#### Data Visualization (4)
- Chart
- Calendar
- Data Table
- Stats Card

## Installation Steps

### 1. Install shadcn/ui Dependencies

```bash
cd apps/web
pnpm add @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react
```

### 2. Add Components as Needed

When you need a component, simply run:
```bash
npx shadcn-ui@latest add [component-name]
```

The CLI will:
- ✅ Download the component
- ✅ Place it in `src/components/ui/`
- ✅ Install required dependencies
- ✅ Configure imports automatically

### 3. Use in Your Pages

```tsx
import { ComponentName } from '@/components/ui/component-name';
```

## Benefits of This Approach

1. **Fast Development** ⚡
   - Instant component generation
   - No manual coding needed
   - Production-ready out of the box

2. **Customizable** 🎨
   - Full source code in your project
   - Easy to modify and extend
   - Not a black box library

3. **Type-Safe** 🔒
   - Full TypeScript support
   - IntelliSense autocomplete
   - Compile-time error checking

4. **Accessible** ♿
   - Built on Radix UI primitives
   - ARIA attributes included
   - Keyboard navigation support

5. **Themeable** 🌈
   - CSS variables for colors
   - Dark mode support
   - Easy to customize

## Next Steps

1. ✅ Configuration complete
2. 🔄 Install dependencies: `pnpm install`
3. 🔄 Add components as needed
4. ✅ Move to Phase 3: Authentication System

## Troubleshooting

### Error: "Cannot find module '@radix-ui/...'"
**Solution**: Run `pnpm install` to install all dependencies

### Error: "Path alias not working"
**Solution**: Restart TypeScript server in VSCode (Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server")

### Error: "Component not found"
**Solution**: Make sure you're in `apps/web` directory when running shadcn commands

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Radix UI Documentation](https://www.radix-ui.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)

---

**Status**: Ready to generate components on-demand
**Next Phase**: Phase 3 - Authentication System