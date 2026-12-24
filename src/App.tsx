import { DeckShell } from './components/DeckShell';
import { SLIDES } from './slides';

export function App() {
  return <DeckShell slides={SLIDES} />;
}

export default App;
