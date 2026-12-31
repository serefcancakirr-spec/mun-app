// Lisans metinleri paketlerin kendi dosyalarından gelir, böylece sürüm değişince yenilenir.
import react from '../../node_modules/react/LICENSE?raw'
import capacitor from '../../node_modules/@capacitor/core/LICENSE?raw'
import app from '../../node_modules/@capacitor/app/LICENSE?raw'
import filesystem from '../../node_modules/@capacitor/filesystem/LICENSE?raw'
import notifications from '../../node_modules/@capacitor/local-notifications/LICENSE?raw'
import preferences from '../../node_modules/@capacitor/preferences/LICENSE?raw'
import share from '../../node_modules/@capacitor/share/LICENSE?raw'
import synapse from '../../node_modules/@capacitor/synapse/LICENSE.md?raw'
import tslib from '../../node_modules/tslib/LICENSE.txt?raw'
import baloo from '../../node_modules/@fontsource-variable/baloo-2/LICENSE?raw'
import nunito from '../../node_modules/@fontsource-variable/nunito/LICENSE?raw'
import ion from '../data/ionfilesystem.txt?raw'
import apache from '../data/apache-2.0.txt?raw'

/** [ad, lisans türü, tam metin] */
export const licenses: [string, string, string][] = [
  ['Baloo 2', 'SIL OFL 1.1', baloo], ['Nunito', 'SIL OFL 1.1', nunito],
  ['React, React DOM, Scheduler', 'MIT', react], ['Capacitor, Capacitor Android', 'MIT', capacitor],
  ['Capacitor App', 'MIT', app], ['Capacitor Filesystem', 'MIT', filesystem], ['Capacitor Local Notifications', 'MIT', notifications], ['Capacitor Preferences', 'MIT', preferences], ['Capacitor Share', 'MIT', share],
  ['Ion Filesystem', 'MIT', ion], ['Capacitor Synapse', 'ISC', synapse], ['tslib', '0BSD', tslib],
  ['AndroidX, Kotlin, kotlinx.coroutines, Apache Cordova', 'Apache 2.0', apache],
]
