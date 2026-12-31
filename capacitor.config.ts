import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.skyobby.parkour',
  appName: 'Sky Obby Parkour',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#6ab5ff',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
