import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Button } from "./Button";

interface ProfessionalCardProps {
    name: string;
    image: string ;
    specialty: string;
    rating: number;
    price: string;
    onBook: () => void;
}

export const ProfessionalCard = ({
    name,
    image,
    specialty,
    rating,
    price,
    onBook,
}: ProfessionalCardProps) => {
    return (
        <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
            <div className="aspect-square overflow-hidden bg-muted">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-1">{name}</h3>
                <p className="text-muted-foreground text-sm mb-3">{specialty}</p>
                <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`h-4 w-4 ${i < rating ? "fill-accent text-yellow-300" : "fill-muted text-muted"
                                }`}
                        />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">({rating}.0)</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-black">{price}</span>
                    <Button onClick={onBook} size="sm" variant="default">
                        Escolha o horario
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
