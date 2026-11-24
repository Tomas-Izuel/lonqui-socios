// Con `types: []` no entran los globales de Node. `setTimeout` es lo único del runtime que core usa y
// existe también en React Native/Expo: se declara acá a mano para que cualquier otro global siga fallando.
declare function setTimeout(handler: () => void, timeout?: number): unknown
