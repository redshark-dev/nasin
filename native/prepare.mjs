// Creates the native project from the Capacitor template and adds our icon, colors and version.
import { execFileSync } from 'node:child_process'
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const [platform] = process.argv.slice(2)

rmSync(platform, { recursive: true, force: true })
execFileSync('npx', ['cap', 'add', platform], { stdio: 'inherit' })

if (platform === 'android') {
  const res = 'android/app/src/main/res'
  cpSync('src-tauri/icons/android', res, { recursive: true })
  cpSync('native/android/res', res, { recursive: true })
  cpSync('native/android/MainActivity.java', 'android/app/src/main/java/online/redshark/nasin/MainActivity.java')
  const [major, minor, patch] = version.split('.').map(Number)
  const file = 'android/app/build.gradle'
  const gradle = readFileSync(file, 'utf8')
    .replace(/versionCode \d+/, `versionCode ${major * 10000 + minor * 100 + patch}`)
    .replace(/versionName "[^"]+"/, `versionName "${version}"`)
  writeFileSync(file, gradle)
} else {
  cpSync('src-tauri/icons/ios/AppIcon-512@2x.png', 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')
}
