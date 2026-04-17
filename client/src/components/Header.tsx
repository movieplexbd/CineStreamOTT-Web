import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, X } from "lucide-react";

/**
 * Header Component
 * Design: Modern streaming aesthetic with dark background
 * - Dark charcoal background (OKLCH: 0.15 0 0)
 * - Purple accent for primary actions
 * - Coral accent for secondary actions
 * - Smooth hover transitions
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 text-2xl font-display font-bold text-primary hover:text-accent transition-colors duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">CS</span>
              </div>
              <span className="hidden sm:inline">CineStream</span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className="text-foreground hover:text-primary transition-colors duration-200 font-medium">
                Home
              </a>
            </Link>
            <Link href="/">
              <a className="text-foreground hover:text-primary transition-colors duration-200 font-medium">
                Movies
              </a>
            </Link>
            <Link href="/">
              <a className="text-foreground hover:text-primary transition-colors duration-200 font-medium">
                Reels
              </a>
            </Link>
            <Link href="/">
              <a className="text-foreground hover:text-primary transition-colors duration-200 font-medium">
                Watchlist
              </a>
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-xs">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-muted border-border text-foreground placeholder:text-muted-foreground pl-10 pr-4 py-2 rounded-lg w-full focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary/10"
            >
              Sign In
            </Button>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 space-y-3 pb-4 border-t border-border pt-4">
            <Link href="/">
              <a className="block text-foreground hover:text-primary transition-colors py-2">
                Home
              </a>
            </Link>
            <Link href="/">
              <a className="block text-foreground hover:text-primary transition-colors py-2">
                Movies
              </a>
            </Link>
            <Link href="/">
              <a className="block text-foreground hover:text-primary transition-colors py-2">
                Reels
              </a>
            </Link>
            <Link href="/">
              <a className="block text-foreground hover:text-primary transition-colors py-2">
                Watchlist
              </a>
            </Link>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1">
                Sign In
              </Button>
              <Button size="sm" className="flex-1">
                Sign Up
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
