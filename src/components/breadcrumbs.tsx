import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, type BreadcrumbEntry } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: BreadcrumbEntry[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items)} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          {items.map((item, index) => (
            <li key={item.path} aria-current={index === items.length - 1 ? "page" : undefined}>
              {index === items.length - 1 ? item.name : <Link href={item.path}>{item.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
