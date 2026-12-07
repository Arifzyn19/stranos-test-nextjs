import { greeting } from '../lib/greeting';

export default function Home() {
  return (
    <main>
      <h1>{greeting}</h1>
      <p>Auto-deploy works. Updated from a new commit.</p>
    </main>
  );
}
