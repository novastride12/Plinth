type Source = { label: string; url: string };

export function SourceChip({ label, url }: Source) {
  return <a className="source-chip" href={url}>{label}</a>;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
});

export function LastVerified({ date, sources }: { date: string; sources: readonly Source[] }) {
  return (
    <div className="verification">
      <span className="source-chip">Last verified <time dateTime={date}>{dateFormat.format(new Date(date))}</time></span>
      {sources.map((source) => <SourceChip key={source.url} {...source} />)}
    </div>
  );
}
