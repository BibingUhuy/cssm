
# CSSM - Minecraft Server Status Checker

<p align="center">
  <img src="assets/image/navbar_logo_cssm_20001212034626.png" width="150" alt="CSSM Logo">
</p>

<h3 align="center">Minecraft Server Status Checker</h3>

<p align="center">
  Check your Minecraft Java & Bedrock server easily, quickly, and for free.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/Bootstrap-5.3.3-purple?logo=bootstrap&logoColor=white">
  <img src="https://img.shields.io/badge/Status-Active-success">
</p>

---

## About

**CSSM (Cek Status Server Minecraft)** adalah aplikasi berbasis website yang dikembangkan oleh **Bhycero Group** untuk membantu pengguna memeriksa status server Minecraft Java Edition dan Bedrock Edition.

Pengguna dapat mengetahui apakah server sedang online atau offline serta melihat informasi server yang tersedia melalui Minecraft Server Status API.

Website ini dirancang dengan tampilan modern, responsif, ringan, dan mudah digunakan di berbagai perangkat.

## Features

- **Java Edition Checker** — Memeriksa server Minecraft Java.
- **Bedrock Edition Checker** — Memeriksa server Minecraft Bedrock.
- **Server Status** — Menampilkan status online atau offline.
- **Player Information** — Menampilkan jumlah pemain online dan maksimal.
- **Server Version** — Menampilkan versi Minecraft.
- **Software Information** — Menampilkan software server jika tersedia.
- **Server MOTD** — Menampilkan Message of the Day.
- **Server Port** — Mendukung pengaturan port Bedrock.
- **Default Port** — Menggunakan port default Bedrock 19132.
- **Responsive Design** — Mendukung desktop, tablet, dan smartphone.
- **Dark Premium UI** — Menggunakan desain dark mode dengan aksen oranye.
- **Free Access** — Gratis digunakan tanpa registrasi.

## Preview

Website:
https://cssm.bhycero.web.id/

## Technology Stack

| Technology | Description |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| Bootstrap 5.3.3 | UI framework |
| Font Awesome 6 | Icon library |
| MCSrvStat API | Minecraft server status data |

## API

CSSM menggunakan Minecraft Server Status API dari MCSrvStat.

**Java Edition**
```text
https://api.mcsrvstat.us/3/{ip}
```

**Bedrock Edition**
```text
https://api.mcsrvstat.us/bedrock/3/{ip}:{port}
```

API digunakan untuk mengambil informasi status dan detail server Minecraft.

Official API:
https://api.mcsrvstat.us/

## Project Structure

```text
CSSM/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── server-status.js
│
├── assets/
│   └── image/
│       ├── favicon.ico
│       └── cssm.png
│
└── README.md
```

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/BibingUhuy/cssm.git
```

### 2. Open Project

Masuk ke direktori proyek:

```bash
cd cssm
```

### 3. Run Website

Buka file `index.html` menggunakan browser.

Alternatifnya, gunakan extension Live Server di Visual Studio Code.

Tidak memerlukan instalasi database atau backend server.

## Usage

1. Buka website CSSM.
2. Pilih Minecraft Java atau Bedrock.
3. Masukkan IP atau domain server.
4. Khusus Bedrock, masukkan port server atau gunakan default port.
5. Klik tombol **Periksa Server**.
6. Tunggu hingga informasi server ditampilkan.

## Credits

**Developer & Project Owner**

Bhycero Group

**GitHub Repository**

https://github.com/BibingUhuy/cssm

**API Provider**

https://api.mcsrvstat.us/

**Framework**

https://getbootstrap.com/

**Icon Library**

https://fontawesome.com/

## Support

CSSM dikembangkan sebagai proyek gratis dan bebas iklan.

Jika kamu ingin mendukung pengembangan dan pemeliharaan website ini, kamu dapat memberikan donasi melalui:

https://saweria.co/Bhycero

## License

Proyek ini menggunakan lisensi MIT.

Lihat file [LICENSE](LICENSE) untuk informasi lebih lanjut.

---

<p align="center">
  <strong>CSSM - Bhycero Group</strong>
  <br>
  Create • Innovate • Inspire
  <br><br>
  © Bhycero Group. All rights reserved.
</p>
