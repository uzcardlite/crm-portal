import { Toaster } from "react-hot-toast";

const color = (name) => `rgb(var(--${name}))`;

export default function Toast() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "14px",
          background: color("surface"),
          color: color("ink"),
          fontSize: "14px",
        },
        success: {
          iconTheme: { primary: color("teal"), secondary: color("surface") },
        },
        error: {
          iconTheme: { primary: color("rose"), secondary: color("surface") },
        },
      }}
    />
  );
}

export { toast } from "react-hot-toast";
