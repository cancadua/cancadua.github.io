import { useState } from 'react';

export const CopyEmail = ({ email }: { email: string }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <span className="copy">
      <button type="button" onClick={copy} aria-label="Copy email address">
        {state === 'copied' ? 'Copied' : 'Copy address'}
      </button>
      <span role="status" className={state === 'failed' ? undefined : 'sr-only'}>
        {state === 'copied' && 'Email address copied'}
        {state === 'failed' && 'Couldn’t copy. Select the address instead.'}
      </span>
    </span>
  );
};
