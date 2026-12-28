// Opens the app from an email button. Mail apps drop links that are not web addresses, so the button
// comes here first. It only ever opens the app's first screen: nothing is read from the address.
'use strict';
if (/iPhone|iPad|Android/i.test(navigator.userAgent)) location.href = 'kartos://';
