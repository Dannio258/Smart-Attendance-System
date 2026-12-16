import { useEffect, useState } from "react";

export function useDebouncedSearch() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(
      () => setQuery(search.trim().toLowerCase()),
      500,
    );
    return () => window.clearTimeout(timer);
  }, [search]);
  return { search, setSearch, query };
}
