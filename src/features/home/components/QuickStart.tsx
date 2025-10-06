import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function QuickStart() {
  return (
    <div className="py-16 px-4 bg-muted/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Get Started in Minutes</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Deploy to Railway in 2 minutes or develop locally in 5. Zero configuration required.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-primary/20">
            <CardHeader>
              <Badge variant="default" className="w-fit mb-2">
                RECOMMENDED
              </Badge>
              <CardTitle>Deploy to Railway</CardTitle>
              <CardDescription>
                One-click deploy with health checks, monitoring, and automatic deployments. No
                configuration needed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded border font-mono text-xs space-y-2">
                <div className="text-muted-foreground">
                  1. Click &ldquo;Deploy on Railway&rdquo;
                </div>
                <div className="text-muted-foreground">2. Set your app name</div>
                <div className="text-muted-foreground">3. Deploy! ✨</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Develop Locally</CardTitle>
              <CardDescription>
                Clone the repo and start building. All tooling pre-configured and ready to use.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded border font-mono text-xs space-y-2">
                <div>
                  <span className="text-primary">$</span> git clone [repo-url]
                </div>
                <div>
                  <span className="text-primary">$</span> npm install
                </div>
                <div>
                  <span className="text-primary">$</span> npm run dev
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Add Your First Feature with Server Actions</CardTitle>
            <CardDescription>
              Create a feature directory, add server actions (no API routes!), build UI components.
              Follow the patterns in{' '}
              <code className="bg-muted px-2 py-1 rounded text-xs">src/features/auth/</code>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Badge variant="secondary" className="mb-2">
                  1. SERVER ACTION
                </Badge>
                <div className="bg-muted p-3 rounded border font-mono text-xs">
                  <div>src/features/my-feature/</div>
                  <div className="ml-4 text-primary">actions/</div>
                  <div className="ml-8">my-action.ts</div>
                </div>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">
                  2. COMPONENT
                </Badge>
                <div className="bg-muted p-3 rounded border font-mono text-xs">
                  <div>src/features/my-feature/</div>
                  <div className="ml-4 text-primary">components/</div>
                  <div className="ml-8">MyForm.tsx</div>
                </div>
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">
                  3. TYPES
                </Badge>
                <div className="bg-muted p-3 rounded border font-mono text-xs">
                  <div>src/features/my-feature/</div>
                  <div className="ml-4 text-primary">types/</div>
                  <div className="ml-8">schemas.ts</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Screaming Architecture Structure</CardTitle>
            <CardDescription>
              Your folders scream what the app does. No more hunting through generic folders like
              &ldquo;components&rdquo; or &ldquo;utils&rdquo;.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded border font-mono text-xs">
              <div>src/</div>
              <div className="ml-4">
                <span className="text-primary">features/</span>
                <span className="text-muted-foreground ml-2"># Business domains</span>
              </div>
              <div className="ml-8">
                <span className="text-primary">auth/</span>
                <span className="text-muted-foreground ml-2"># Authentication feature</span>
              </div>
              <div className="ml-12">actions/ # Server actions (no API routes!)</div>
              <div className="ml-12">components/ # Auth UI components</div>
              <div className="ml-12">lib/ # Auth utilities</div>
              <div className="ml-12">types/ # Zod schemas</div>
              <div className="ml-8">
                <span className="text-primary">dashboard/</span>
                <span className="text-muted-foreground ml-2"># Dashboard feature</span>
              </div>
              <div className="ml-8">
                <span className="text-primary">home/</span>
                <span className="text-muted-foreground ml-2"># Homepage feature</span>
              </div>
              <div className="ml-4">
                <span className="text-primary">app/</span>
                <span className="text-muted-foreground ml-2"># Next.js routing only</span>
              </div>
              <div className="ml-8">api/health/ # Health checks</div>
              <div className="ml-8">api/system/ # System monitoring</div>
              <div className="ml-4">
                <span className="text-primary">components/ui/</span>
                <span className="text-muted-foreground ml-2"># shadcn/ui (Amber theme)</span>
              </div>
              <div className="ml-4">
                <span className="text-primary">core/</span>
                <span className="text-muted-foreground ml-2"># Shared business rules</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
