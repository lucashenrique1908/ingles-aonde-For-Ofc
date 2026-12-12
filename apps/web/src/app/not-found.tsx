import Link from "next/link";
import { headers } from "next/headers";
export default async function NotFound() {
  const english = (await headers()).get("x-site-locale") === "en";
  return (
    <main className="container section">
      <h1>{english ? "Page unavailable" : "Página indisponível"}</h1>
      <Link className="button" href={english ? "/en" : "/pt"}>
        {english ? "Home" : "Página inicial"}
      </Link>
    </main>
  );
}
