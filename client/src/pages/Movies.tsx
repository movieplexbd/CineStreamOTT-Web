import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Play, Plus, Star, Search, Filter } from "lucide-react";

/**
 * Movies Page
 * Design: Grid layout with filtering and search
 * - Search functionality
 * - Category filters
 * - Rating filters
 * - Movie grid display
 */

interface Movie {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: number;
  category: string;
  image: string;
}

const mockMovies: Movie[] = [
  {
    id: "1",
    title: "Neon Apocalypse",
    description: "A thrilling sci-fi action film.",
    rating: 8.5,
    year: 2024,
    category: "Action",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-action-8erZkdsRzXc7fgrqrJCpkH.webp",
  },
  {
    id: "2",
    title: "Romance Dreams",
    description: "A heartwarming love story.",
    rating: 8.2,
    year: 2024,
    category: "Romance",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-romance-FsgJeo53JVtmmbCxDufVM9.webp",
  },
  {
    id: "3",
    title: "Silent Shadows",
    description: "A gripping thriller.",
    rating: 8.7,
    year: 2024,
    category: "Thriller",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-thriller-fBmTRpCoWRRhY6yxtdqwj.webp",
  },
];

export default function Movies() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minRating, setMinRating] = useState(0);

  const categories = ["All", "Action", "Romance", "Thriller", "Comedy", "Sci-Fi", "Drama"];

  const filteredMovies = mockMovies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || movie.category === selectedCategory;
    const matchesRating = movie.rating >= minRating;
    return matchesSearch && matchesCategory && matchesRating;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">
            Browse Movies
          </h1>
          <p className="text-muted-foreground">
            Explore our vast collection of movies
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-card/50 border-b border-border py-6 sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-muted border-border text-foreground placeholder:text-muted-foreground pl-10 pr-4 py-3 rounded-lg w-full"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>

            {/* Filter Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              {/* Category Filter */}
              <div className="flex-1">
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground hover:bg-muted/80"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Min Rating: {minRating.toFixed(1)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={minRating}
                  onChange={(e) => setMinRating(parseFloat(e.target.value))}
                  className="w-32 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Movies Grid */}
      <section className="py-12 container mx-auto px-4">
        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground mb-4">
              No movies found matching your criteria
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setMinRating(0);
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

function MovieCard({ movie }: { movie: Movie }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer transform hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-64 overflow-hidden bg-muted">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {isHovered && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3 backdrop-blur-sm">
            <button className="w-12 h-12 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center text-primary-foreground transition-all transform hover:scale-110">
              <Play className="w-5 h-5 fill-current" />
            </button>
            <button className="w-12 h-12 bg-accent hover:bg-accent/90 rounded-full flex items-center justify-center text-accent-foreground transition-all transform hover:scale-110">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-display font-bold text-foreground mb-2 line-clamp-2">
          {movie.title}
        </h3>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-semibold text-foreground">
              {movie.rating}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">{movie.year}</span>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {movie.description}
        </p>

        <span className="inline-block px-2 py-1 bg-primary/20 text-primary rounded text-xs font-semibold">
          {movie.category}
        </span>
      </div>
    </Card>
  );
}
