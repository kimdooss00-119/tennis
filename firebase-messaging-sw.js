// 앱이 꺼져 있을 때 알림을 받아 주는 파일입니다. index.html과 같은 폴더에 두세요.
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// ① index.html에 넣은 firebaseConfig와 똑같이 붙여넣으세요
firebase.initializeApp({
  apiKey: "AIzaSyD9M2GXPnAEuGRYy6HN9p2LiSOyPFtQLOA",
  authDomain: "tennis-check-3fc12.firebaseapp.com",
  projectId: "tennis-check-3fc12",
  storageBucket: "tennis-check-3fc12.firebasestorage.app",
  messagingSenderId: "565279974354",
  appId: "1:565279974354:web:d88e95aaec146a54265e0b",
  measurementId: "G-QJ8NXCD0GK"
});

firebase.messaging();   // 알림 표시는 Firebase가 자동으로 처리합니다
