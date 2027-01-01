export default function Loading() {
  return (
    <div className="container page-stack">
      <div className="skeleton" style={{ height: 34, width: '38%', maxWidth: 320 }} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: 16,
        }}
      >
        {Array.from({ length: 10 }).map((_, idx) => (
          <div key={idx} className="skeleton" style={{ height: 210, borderRadius: 20 }} />
        ))}
      </div>
    </div>
  );
}
