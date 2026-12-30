import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.orvencasido.matchanotes',
  appName: 'MatchaNotes',
  webDir: 'dist',
  android: {
    backgroundColor: '#FBFBF9',
    allowMixedContent: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: 'LIGHT',
      backgroundColor: '#FBFBF9',
    },
  },
}

export default config
