// The earlier Godot version of this page installed a service worker here. This one takes its place and removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.registration.unregister()));
