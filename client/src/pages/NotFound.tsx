import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

/**
 * NotFound Page (404)
 * Design: Error page with clear navigation back
 * - Dark background matching theme
 * - Purple accent for emphasis
 * - Clear CTA to return home
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        {/* Error Code */}
        <div className="space-y-2">
          <h1 className="text-8xl md:text-9xl font-display font-bold text-primary">
            404
          </h1>
          <p className="text-2xl font-display font-bold text-foreground">
            Page Not Found
          </p>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-lg">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        {/* Suggestions */}
        <div className="bg-card border border-border rounded-lg p-6 text-left space-y-3">
          <p className="font-semibold text-foreground">Try:</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Check the URL for typos</li>
            <li>• Go back to the previous page</li>
            <li>• Use the search function to find content</li>
            <li>• Return to the home page</li>
          </ul>
        </div>

        {/* CTA Button */}
        <Link href="/">
          <a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 w-full">
              <Home className="w-4 h-4" />
              Go to Home
            </Button>
          </a>
        </Link>
      </div>
    </div>
  );
}
