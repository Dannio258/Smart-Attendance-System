import { formatDay } from "../../lib/schoolTime";

export default function PageHeader({
  title,
  date,
}: {
  title: string;
  date: string;
}) {
  return (
    <header className="mb-9 flex flex-wrap items-center gap-x-10 gap-y-3">
      <h1 className="text-3xl font-bold tracking-tight xl:text-4xl">{title}</h1>
      <time
        dateTime={date}
        className="border-surface border-l-2 py-2 pl-8 text-sm font-medium"
      >
        {formatDay(date)}
      </time>
    </header>
  );
}
