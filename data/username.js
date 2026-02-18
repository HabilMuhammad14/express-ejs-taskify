// file: data/username.js
let username = ""; // variabel bisa diubah

export default {
  get: () => username,
  set: (value) => { username = value }
};
