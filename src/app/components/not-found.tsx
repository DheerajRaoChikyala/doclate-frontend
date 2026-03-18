import { useNavigate } from "react-router";
import { FileQuestion } from "lucide-react";
import { Button } from "./ui/button";

export function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
      <FileQuestion className="w-12 h-12 text-gray-300 mb-4" />
      <h2 className="text-[18px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Page not found</h2>
      <p className="text-[13px] text-muted-foreground mb-4">
        The page you're looking for doesn't exist.
      </p>
      <Button variant="outline" size="sm" onClick={() => navigate("/")}>
        Back to Dashboard
      </Button>
    </div>
  );
}
