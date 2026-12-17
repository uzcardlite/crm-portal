import Logo from "./Logo";
import Spinner from "./Spinner";

// Takes over from the native splash, so it repeats it: the mark on the plain
// background.
export default function LoadingScreen() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-7 bg-bg">
      <Logo className="h-28 w-auto" />
      <Spinner size={26} />
    </div>
  );
}
