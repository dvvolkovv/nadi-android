import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gsmsoft.nadi',
  appName: 'Nadi',
  webDir: 'www',
  server: {
    url: 'https://selyanska.eu',
    cleartext: false,
    androidScheme: 'https'
  }
};

export default config;
