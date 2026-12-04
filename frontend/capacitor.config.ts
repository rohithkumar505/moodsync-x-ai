import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.moodsync.xai',
  appName: 'MoodSync X AI',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: true,
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#0a0618',
  },
  plugins: {
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0a0618',
    },
  },
};

export default config;
