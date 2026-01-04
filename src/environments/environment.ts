// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  //baseApiUrl: "http://localhost:5000/api",
  baseApiUrl: 'https://ifacilita.com:5000/api',
  baseChatApiUrl: "http://localhost:5400/api/chat",
  suporteEmail: "contato@ifacilita.com",
  googleAPI:
    "624796833023-clhjgupm0pu6vgga7k5i5bsfp6qp6egh.apps.googleusercontent.com",
  facebookAPI: "3136943889723384",
  firebase: {
    apiKey: "AIzaSyDdCamVtJ-B42tWo0FlTpd5tzTZ-WQVIWY",
    authDomain: "ifacilita-998e2.firebaseapp.com",
    databaseURL: "https://ifacilita-998e2.firebaseio.com",
    projectId: "ifacilita-998e2",
    storageBucket: "ifacilita-998e2.appspot.com",
    messagingSenderId: "271687680582",
    appId: "1:271687680582:web:bb37317aac7029eaaa4047",
    measurementId: "G-FCVH5DS1Z0",
  },
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
