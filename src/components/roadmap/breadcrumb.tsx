import Link from "next/link";

export function Breadcrumb({ title }: { title: string }) {
  return (
    <p className="mb-2 text-sm text-muted-foreground">
      <Link href="/" className="hover:text-foreground">
        Home
      </Link>{" "}
      / {title}
    </p>
  );
}
