import { WifiOff } from "lucide-react";
import Button from "../ui/Button";
import EmptyState from "../ui/EmptyState";

// Failed request inside a card slot: the toast already told the user what went
// wrong, this gives them the way back.
export default function PortalErrorState({ onRetry }) {
  return (
    <EmptyState
      icon={WifiOff}
      text="Yuklanmadi"
      action={
        onRetry && (
          <Button size="sm" variant="secondary" onClick={onRetry}>
            Qayta urinish
          </Button>
        )
      }
    />
  );
}
