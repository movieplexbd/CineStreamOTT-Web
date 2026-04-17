import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Plus, Star, ChevronRight } from "lucide-react";

/**
 * Home Page
 * Design: Modern streaming aesthetic
 * - Hero banner with featured movie
 * - Horizontal carousels for movie collections
 * - Category sections
 * - Trending movies section
 */

interface Movie {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: number;
  category: string;
  image: string;
  backdrop?: string;
}

// Mock data - will be replaced with Firebase integration
const mockMovies: Movie[] = [
  {
    id: "1",
    title: "Neon Apocalypse",
    description: "A thrilling sci-fi action film set in a dystopian future.",
    rating: 8.5,
    year: 2024,
    category: "Action",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/hero-featured-movie-Rydsbz3QXhP4k2sL5NgA3U.webp",
    backdrop: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/hero-featured-movie-HLDDvTM5dcPeznRjbDDo2H.png",
  },
  {
    id: "2",
    title: "Cosmic Fade",
    description: "An epic space adventure beyond imagination.",
    rating: 8.2,
    year: 2024,
    category: "Sci-Fi",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/hero-trending-section-ENqAzVeth4fYzpiKSL3YG4.webp",
  },
  {
    id: "3",
    title: "Silent Shadows",
    description: "A gripping thriller that will keep you on edge.",
    rating: 8.7,
    year: 2024,
    category: "Thriller",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-thriller-fBmTRpCoWRRhY6yxtdqwj.webp",
  },
  {
    id: "4",
    title: "Future's Echo",
    description: "A mind-bending sci-fi mystery.",
    rating: 8.4,
    year: 2023,
    category: "Sci-Fi",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663550157311/9yeDqmvRcH7P9oDQGK2PiS/category-banner-action-8erZkdsRzXc7fgrqrJCpkH.webp",
  },
];

export default function Home() {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    // Simulate data fetching from Firebase
    setTrendingMovies(mockMovies);
  }, []);

  const categories = ["All", "Action", "Romance", "Thriller", "Comedy", "Sci-Fi"];
  const filteredMovies = selectedCategory === "All" 
    ? trendingMovies 
    : trendingMovies.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden rounded-b-2xl">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${mockMovies[0]?.backdrop || mockMovies[0]?.image}')`,
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex items-center container mx-auto px-4">
          <div className="max-w-2xl space-y-6">
            <div className="space-y-2">
              <p className="text-accent font-semibold uppercase tracking-wider text-sm">
                Featured Now
              </p>
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white leading-tight">
                {mockMovies[0]?.title}
              </h1>
            </div>

            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              {mockMovies[0]?.description}
            </p>

            {/* Movie Info */}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-accent text-accent" />
                <span className="text-white font-semibold">
                  {mockMovies[0]?.rating}
                </span>
              </div>
              <div className="text-gray-400">
                {mockMovies[0]?.year}
              </div>
              <div className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
                {mockMovies[0]?.category}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 px-8"
              >
                <Play className="w-5 h-5 fill-current" />
                Play Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 gap-2 px-8"
              >
                <Plus className="w-5 h-5" />
                Add to Watchlist
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Trending Now
          </h2>
          <p className="text-muted-foreground">
            Discover what everyone is watching
          </p>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-card/50 border-t border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
            Browse by Category
          </h2>

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/50"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filtered Movies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Unlimited Entertainment
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stream thousands of movies and series. Cancel anytime.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
          >
            Start Free Trial
          </Button>
        </div>
      </section>
    </div>
  );
}

/**
 * Movie Card Component
 * Reusable card for displaying movie information
 */
function MovieCard({ movie }: { movie: Movie }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer transform hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Movie Image */}
      <div className="relative h-64 overflow-hidden bg-muted">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Overlay on Hover */}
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

      {/* Movie Info */}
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

        <div className="flex gap-2">
          <span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-semibold">
            {movie.category}
          </span>
        </div>
      </div>
    </Card>
  );
}
