import { useCallback, useState } from 'react';
import Desktop from './os/Desktop.jsx';
import BootScreen, { shouldBoot } from './os/BootScreen.jsx';

export default function App() {
  const [booting, setBooting] = useState(shouldBoot);
  const done = useCallback(() => setBooting(false), []);

  return (
    <>
      {/* Desktop mounts underneath so the wallpaper is ready when the boot screen fades. */}
      <Desktop />
      {booting && <BootScreen onDone={done} />}
    </>
  );
}
