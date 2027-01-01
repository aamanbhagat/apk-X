interface JsonLdProps {
  data: Record<string, unknown> | null | undefined;
}

export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;
  // Escape "<" to prevent closing </script> injection from dynamic strings.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
