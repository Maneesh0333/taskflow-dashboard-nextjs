import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PropsTypes = {
  title: string;
  stat: number;
}

export function StatCard({ title, stat }: PropsTypes) {
  return (
    <Card className="w-full hover:shadow-md transition">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="text-3xl font-bold">
        {stat}
      </CardContent>
    </Card>
  );
}