import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-gold">404</p>
        <h1 className="mt-4 font-display text-5xl text-foreground">
          გვერდი ვერ მოიძებნა
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          გვერდი, რომელსაც ეძებთ, არ არსებობს ან გადატანილია.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-none border border-forest bg-forest px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-forest/90"
        >
          მთავარზე დაბრუნება
        </Link>
      </div>
    </div>
  );
}
