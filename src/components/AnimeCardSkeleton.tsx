import { Card, CardContent } from './ui/card';
import { Skeleton } from './ui/skeleton';

const AnimeCardSkeleton = () => {
  return (
    <Card className="overflow-hidden h-full">
      <Skeleton className="aspect-[2/3] w-full" />
      <CardContent className="p-4">
        <Skeleton className="h-5 w-full mb-2" />
        <Skeleton className="h-4 w-1/2" />
      </CardContent>
    </Card>
  );
};

export default AnimeCardSkeleton;