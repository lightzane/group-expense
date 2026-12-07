import { useCallback, useState } from "react";

export function useSelection() {
  const [active, setActive] = useState(false);
  const [ids, setIds] = useState<ReadonlySet<string>>(new Set());

  const start = useCallback((id?: string) => {
    setActive(true);
    setIds(new Set(id ? [id] : []));
  }, []);

  const cancel = useCallback(() => {
    setActive(false);
    setIds(new Set());
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return { active, ids, start, cancel, toggle };
}

export type Selection = ReturnType<typeof useSelection>;
