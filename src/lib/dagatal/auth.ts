// Sveltia CMS git/shared/auth.js: external OAuth popup protocol. The token stays in memory.
const origin = 'https://sveltia-cms-auth.magnus-588.workers.dev';
export function signIn(signal: AbortSignal): Promise<string> {
  const query = new URLSearchParams({
    provider: 'github',
    site_id: location.hostname,
    scope: 'repo',
  });
  const popup = window.open(
    `${origin}/auth?${query}`,
    'dagatal-auth',
    'popup,width=600,height=800',
  );
  if (!popup) return Promise.reject(Error('Opnaðu sprettigluggann til að skrá þig inn.'));
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      window.removeEventListener('message', receive);
      signal.removeEventListener('abort', cancel);
      clearInterval(timer);
      popup.close();
    };
    const cancel = () => {
      cleanup();
      reject(Error('Hætt var við innskráningu.'));
    };
    function receive(e: MessageEvent) {
      if (e.source !== popup || e.origin !== origin || typeof e.data !== 'string') return;
      if (e.data === 'authorizing:github') {
        popup!.postMessage(e.data, origin);
        return;
      }
      const result = /^authorization:github:(success|error):([\s\S]+)$/.exec(e.data);
      if (!result) return;
      cleanup();
      try {
        const data = JSON.parse(result[2]);
        if (result[1] !== 'success' || typeof data.token !== 'string' || !data.token) throw Error();
        resolve(data.token);
      } catch {
        reject(Error('Innskráning tókst ekki.'));
      }
    }
    const timer = setInterval(() => {
      if (popup.closed) cancel();
    }, 500);
    window.addEventListener('message', receive);
    signal.addEventListener('abort', cancel, { once: true });
  });
}
