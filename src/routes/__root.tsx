import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Store } from 'lucide-react';

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-background">
      
      {/* Header */}
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold flex items-center gap-2" >   <Store />   E-Store</h1>
          <div className="flex items-center gap-4">
             🛒
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  ),
})
