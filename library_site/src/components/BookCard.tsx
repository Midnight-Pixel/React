import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Heart, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string;
  rating: number;
  year: number;
  pages: number;
  isbn: string;
  coverUrl: string;
  available: boolean;
}

interface BookCardProps {
  book: Book;
  onBookClick: (book: Book) => void;
}

export function BookCard({ book, onBookClick }: BookCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
      onClick={() => onBookClick(book)}
    >
      <CardContent className="p-4">
        <div className="aspect-[3/4] relative mb-4 overflow-hidden rounded-md">
          <ImageWithFallback
            src={book.coverUrl}
            alt={`${book.title} cover`}
            className="w-full h-full object-cover"
          />
          <button 
            className="absolute top-2 right-2 p-1 bg-white/80 hover:bg-white rounded-full transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              // Handle favorite toggle
            }}
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold line-clamp-2">{book.title}</h3>
          <p className="text-sm text-muted-foreground">{book.author}</p>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm">{book.rating}</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {book.category}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{book.year}</span>
            <Badge variant={book.available ? "default" : "destructive"}>
              {book.available ? "Available" : "Checked Out"}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}