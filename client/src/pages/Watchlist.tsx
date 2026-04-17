import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Trash2, Star } from "lucide-react";

/**
 * Watchlist Page
 * Design: Personal collection view
 * - Display saved movies
 * - Remove from watchlist
 * - Play functionality
 */

interface WatchlistMovie {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: number;
  category: string;
  image: string;
  addedDate: string;
}

const mockWatchlist: WatchlistMovie[] = [
  {
    id: "1",
    title: "Neon Apocalypse",
    description: "A thrilling sci-fi action film.",
    rating: 8.5,
    year: 2024,
    category: "Action",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-action-8erZkdsRzXc7fgrqrJCpkH.webp",
    addedDate: "2024-04-15",
  },
  {
    id: "2",
    title: "Romance Dreams",
    description: "A heartwarming love story.",
    rating: 8.2,
    year: 2024,
    category: "Romance",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-romance-FsgJeo53JVtmmbCxDufVM9.webp",
    addedDate: "2024-04-14",
  },
];

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistMovie[]>(mockWatchlist);

  const removeFromWatchlist = (id: string) => {
    setWatchlist(watchlist.filter((movie) => movie.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">
            My Watchlist
          </h1>
          <p className="text-muted-foreground">
            {watchlist.length} {watchlist.length === 1 ? "movie" : "movies"} saved
          </p>
        </div>
      </section>

      {/* Watchlist Content */}
      <section className="py-12 container mx-auto px-4">
        {watchlist.length > 0 ? (
          <div className="space-y-4">
            {watchlist.map((movie) => (
              <WatchlistItem
                key={movie.id}
                movie={movie}
                onRemove={() => removeFromWatchlist(movie.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Your watchlist is empty
            </h2>
            <p className="text-muted-foreground mb-8">
              Start adding movies to your watchlist to keep track of what you want to watch.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Browse Movies
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

function WatchlistItem({
  movie,
  onRemove,
}: {
  movie: WatchlistMovie;
  onRemove: () => void;
}) {
  return (
    <Card className="overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 group">
      <div className="flex flex-col md:flex-row gap-6 p-6">
        {/* Movie Image */}
        <div className="relative h-48 md:h-auto md:w-32 flex-shrink-0 overflow-hidden rounded-lg">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
            <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center text-primary-foreground transform scale-0 group-hover:scale-100 transition-transform">
              <Play className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>

        {/* Movie Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-2">
              {movie.title}
            </h3>

            <div className="flex items-center gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="font-semibold text-foreground">
                  {movie.rating}/10
                </span>
              </div>
              <span className="text-muted-foreground">{movie.year}</span>
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
                {movie.category}
              </span>
            </div>

            <p className="text-muted-foreground mb-4">
              {movie.description}
            </p>

            <p className="text-xs text-muted-foreground">
              Added on {new Date(movie.addedDate).toLocaleDateString()}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 flex-1">
              <Play className="w-4 h-4 fill-current" />
              Play
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={onRemove}
              className="border-destructive text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
