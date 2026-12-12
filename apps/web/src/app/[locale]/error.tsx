"use client";
import { usePathname } from "next/navigation";
import { Button, Container, ErrorState } from "../../components/ui";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const english = usePathname().startsWith("/en");
  return (
    <Container className="section">
      <ErrorState>
        <h1>{english ? "Page unavailable" : "Página indisponível"}</h1>
        <Button onClick={reset}>
          {english ? "Try again" : "Tentar novamente"}
        </Button>
      </ErrorState>
    </Container>
  );
}
