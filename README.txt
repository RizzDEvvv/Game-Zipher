GAME ZIPHER WEBSITE
Upload semua isi folder ini ke root repository GitHub Pages.
Settings > Pages > Deploy from a branch > main / (root).
Buat GitHub Release berisi APK, lalu salin URL asset APK ke downloadUrl di version.json.
Sesuaikan latestVersionCode dan latestVersionName dengan versi Android yang sebenarnya.
minimumVersionCode dan forceUpdate harus sesuai implementasi aplikasi Android Anda.
Untuk memaksa update, naikkan minimumVersionCode dan set forceUpdate true jika aplikasi mendukungnya.
Pastikan format JSON sama dengan parser aplikasi Android Anda; file contoh ini bukan jaminan kompatibilitas.
Website tidak mengimplementasikan pemblokiran aplikasi; itu ditangani aplikasi Android.
Jangan unggah keystore, password, token, atau source rahasia.
