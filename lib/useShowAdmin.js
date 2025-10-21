import { useEffect, useState } from 'react';

export default function useShowAdmin(AsyncStorage) {
  const [show, setShow] = useState(Boolean(process.env.SHOW_ADMIN && (process.env.SHOW_ADMIN === '1' || process.env.SHOW_ADMIN === 'true')));

  useEffect(() => {
    let mounted = true;
    async function check() {
      if (show) return; // already true via env
      try {
        const storage = AsyncStorage || require('@react-native-async-storage/async-storage');
        const val = await storage.getItem('showAdmin');
        if (mounted && (val === '1' || val === 'true')) setShow(true);
      } catch (e) {
        // ignore
      }
    }
    check();
    return () => { mounted = false; };
  }, [show, AsyncStorage]);

  return show;
}
