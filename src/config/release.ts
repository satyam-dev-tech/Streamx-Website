export interface ReleaseChangelog {
  newFeatures: string[];
  improvements: string[];
  bugFixes: string[];
}

export interface StreamXRelease {
  appName: string;
  version: string;
  releaseDate: string;
  fileSize: string;
  androidCompatibility: string;
  architecture: string;
  apkFileName: string;
  /**
   * Direct download URL for the StreamX APK.
   * Default placeholder points to `/downloads/streamx-latest.apk`.
   * Replace this in `/public/release-manifest.json` (runtime) or here (compile-time)
   * with a hosted APK file path or external release asset URL.
   */
  downloadUrl: string;
  /**
   * Set to false once the real APK binary is uploaded to `downloadUrl`.
   */
  isPlaceholderBuild: boolean;
  whatsNew: ReleaseChangelog;
}

export const DEFAULT_RELEASE: StreamXRelease = {
  appName: 'StreamX',
  version: '7.6.0',
  releaseDate: 'December 30, 2026',
  fileSize: 'Size Optimized',
  androidCompatibility: 'Android 8.0+ (API 26+)',
  architecture: 'Universal (arm64-v8a / armeabi-v7a)',
  apkFileName: 'StreamX-v7.6.0-Release.apk',
  downloadUrl: 'https://github.com/satyam-dev-tech/Streamx-Source-Codes/releases/download/v7.6.0-release/StreamX-v7.6.0-Release.apk',
  isPlaceholderBuild: false,
  whatsNew: {
    newFeatures: [
      'Introduced a premium Liquid Glass navigation bar with a translucent glass design, colourful reflections, and a spacious capsule-shaped layout.',
      'Added a water-fluid switching animation that stretches, morphs, and flows smoothly between active navigation tabs.',
      'Added tap and finger-drag tab switching so the liquid indicator follows your finger and settles smoothly on the selected destination.',
    ],
    improvements: [
      'Optimized navigation animations for smoother, lag-free performance with efficient GPU rendering and reduced unnecessary calculations.',
      'Completed APK size optimization including code shrinking, resource optimization, unused dependency removal, image compression, and native library packaging improvements.',
      'Preserved all existing streaming features, 4K UHD video playback, EAX 4.1 surround sound, subtitles, audio tracks, and provider integrations.',
    ],
    bugFixes: [
      'Eliminated frame stutters during rapid tab tapping and continuous finger-drag navigation gestures.',
      'Resolved an issue where external subtitle tracks could reset when switching streaming sources.',
      'Fixed occasional playback state loss after rotating between portrait and landscape modes.',
    ],
  },
};

export const EXTENSION_REPOSITORY = {
  name: 'Phisher98 Extensions',
  officialUrl: 'https://github.com/phisher98/cloudstream-extensions-phisher',
  manifestUrl:
    'https://raw.githubusercontent.com/phisher98/cloudstream-extensions-phisher/refs/heads/builds/repo.json',
} as const;
