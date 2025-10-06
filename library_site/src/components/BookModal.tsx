import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, Calendar, FileText, Hash, Heart } from "lucide-react";
import { Book } from "./BookCard";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BookModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BookModal({ book, isOpen, onClose }: BookModalProps) {
  if (!book) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{book.title}</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <div className="aspect-[3/4] relative overflow-hidden rounded-lg">
              <ImageWithFallback
                src={book.coverUrl}
                alt={`${book.title} cover`}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="mt-4 space-y-4">
              <div className="flex gap-2">
                <Button 
                  variant={book.available ? "default" : "destructive"}
                  className="flex-1"
                  disabled={!book.available}
                >
                  {book.available ? "Borrow Book" : "Unavailable"}
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{book.rating}</span>
                </div>
                <Badge variant="outline">{book.category}</Badge>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">About this book</h3>
              <p className="text-muted-foreground leading-relaxed">
                {book.description}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Author:</span>
                  <span className="text-muted-foreground">{book.author}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium">Published:</span>
                  <span className="text-muted-foreground">{book.year}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span className="font-medium">Pages:</span>
                  <span className="text-muted-foreground">{book.pages}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Hash className="h-4 w-4" />
                  <span className="font-medium">ISBN:</span>
                  <span className="text-muted-foreground font-mono text-sm">{book.isbn}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="font-medium">Status:</span>
                  <Badge variant={book.available ? "default" : "destructive"}>
                    {book.available ? "Available" : "Checked Out"}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="font-medium">Category:</span>
                  <Badge variant="outline">{book.category}</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}