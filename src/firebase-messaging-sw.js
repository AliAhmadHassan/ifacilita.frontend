importScripts('https://www.gstatic.com/firebasejs/8.1.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.1.1/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyDdCamVtJ-B42tWo0FlTpd5tzTZ-WQVIWY",
    authDomain: "ifacilita-998e2.firebaseapp.com",
    databaseURL: "https://ifacilita-998e2.firebaseio.com",
    projectId: "ifacilita-998e2",
    storageBucket: "ifacilita-998e2.appspot.com",
    messagingSenderId: "271687680582",
    appId: "1:271687680582:web:bb37317aac7029eaaa4047",
    measurementId: "G-FCVH5DS1Z0"
});

const messaging = firebase.messaging();