
# Panduan Menyalin Proyek ke GitHub dari Komputer Lokal

Karena terminal di Firebase Studio mengalami kendala, ikuti panduan ini untuk mengunggah kode Anda ke GitHub menggunakan terminal di komputer **lokal** Anda (bukan di Firebase Studio).

### Prasyarat

- Pastikan Anda sudah menginstal [Git](https://git-scm.com/downloads) di komputer Anda.

### Langkah-langkah

**Langkah 1: Buka Terminal di Komputer Anda**

-   **Di Windows:** Buka Command Prompt, PowerShell, atau Git Bash.
-   **Di Mac/Linux:** Buka aplikasi Terminal.

**Langkah 2: Clone Repositori Kosong dari GitHub**

Jalankan perintah ini di terminal lokal Anda untuk mengunduh repositori yang masih kosong dari GitHub ke komputer Anda.

```sh
git clone https://github.com/azmiazizah18/siakad-tkj.git
```

**Langkah 3: Masuk ke Folder Proyek**

Setelah selesai, masuk ke dalam folder baru yang baru saja dibuat.

```sh
cd siakad-tkj
```

**Langkah 4: Salin Semua File dari Firebase Studio ke Folder Lokal**

Ini adalah langkah manual yang paling penting.

1.  Di jendela Firebase Studio, lihat daftar file di sebelah kiri.
2.  Di komputer Anda, buka folder `siakad-tkj` yang baru saja Anda buat pada Langkah 3.
3.  Sekarang, salin **semua file dan folder** dari proyek di Firebase Studio ke dalam folder `siakad-tkj` di komputer Anda. Anda harus membuat ulang struktur file dan menyalin isi setiap file satu per satu.
    - Mulai dari `.gitignore`, `apphosting.yaml`, `package.json`, folder `src`, dan seterusnya. Pastikan **semuanya** tersalin.

**Langkah 5: Unggah Semuanya ke GitHub**

Kembali ke terminal di komputer lokal Anda (yang sudah berada di dalam folder `siakad-tkj`). Jalankan perintah-perintah ini satu per satu:

1.  **Tambahkan semua file baru:**
    ```sh
    git add .
    ```

2.  **Simpan perubahan (commit):**
    ```sh
    git commit -m "Initial project upload from local machine"
    ```

3.  **Unggah (push) ke GitHub:**
    ```sh
    git push -u origin main
    ```

Jika terminal meminta login, masukkan username GitHub Anda (`azmiazizah18`) dan gunakan **Personal Access Token (PAT)** yang sudah Anda buat sebelumnya sebagai password.

Setelah ini selesai, semua kode Anda akan ada di GitHub dan Anda bisa melanjutkan proses deployment di Firebase Console.
