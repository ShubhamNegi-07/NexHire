export default function BrandLogo({ loading }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap font-bold tracking-tight">
      <img loading={loading} src="/nexhire-mark.svg" alt="" width="32" height="32" />
      NexHire
    </span>
  );
}