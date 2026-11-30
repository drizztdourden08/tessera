/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CardLift } from './card-lift.type';

const useCardLanding = (lift: CardLift | null) => {
  const held = useRef<CardLift | null>(null);
  const [lifted, setLifted] = useState(false);
  const [landing, setLanding] = useState<CardLift | null>(null);
  if (lifted !== (lift !== null)) {
    setLifted(lift !== null);
    setLanding(lift ? null : held.current);
  }
  useEffect(() => {
    if (lift) held.current = lift;
  });
  const onLanded = useCallback(() => setLanding(null), []);
  return { landing, onLanded };
};

export { useCardLanding };
