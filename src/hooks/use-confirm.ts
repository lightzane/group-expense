import { useCallback, useState } from "react";

export function useConfirm<T>() {
  const [value, setValue] = useState<T>();
  const [open, setOpen] = useState(false);

  const ask = useCallback((next: T) => {
    setValue(next);
    setOpen(true);
  }, []);

  return { value, open, ask, onOpenChange: setOpen };
}
