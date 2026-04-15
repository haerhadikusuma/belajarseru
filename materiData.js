export const materiData = {
  dasar: {
    title: "Level Dasar",
    color: "#27ae60",
    topics: [
      {
        id: "dasar-1",
        title: "Pengertian Jaringan Komputer",
        summary: "Apa itu jaringan komputer?",
        content: `
## Pengertian Jaringan Komputer

Jaringan komputer adalah kumpulan dua atau lebih komputer yang saling terhubung untuk berbagi data, informasi, dan sumber daya (seperti printer, internet, dll).

### Kenapa Perlu Jaringan?
- **Berbagi File** - Kirim data antar komputer tanpa flashdisk
- **Berbagi Internet** - Satu koneksi internet bisa dipakai banyak komputer
- **Berbagi Printer** - Satu printer bisa dipakai banyak komputer
- **Komunikasi** - Chat, email, video call antar komputer

### Analogi Sederhana
Bayangkan jaringan komputer seperti **jalan raya** yang menghubungkan rumah-rumah. Data adalah **mobil** yang berjalan membawa surat (informasi) dari satu rumah ke rumah lain.

<div class="highlight-box">
<strong>Intinya:</strong> Jaringan komputer = koneksi antar perangkat agar bisa saling berkomunikasi dan berbagi sumber daya.
</div>
        `
      },
      {
        id: "dasar-2",
        title: "Jenis Jaringan (LAN, MAN, WAN)",
        summary: "Perbedaan LAN, MAN, dan WAN",
        content: `
## Jenis-Jenis Jaringan

Berdasarkan luas area, jaringan dibagi menjadi 3:

### 1. LAN (Local Area Network)
- **Area:** Kecil (satu gedung / ruang)
- **Jarak:** Sampai 1 km
- **Contoh:** Jaringan lab komputer sekolah, warnet, kantor kecil
- **Perangkat:** Switch, kabel UTP, WiFi

### 2. MAN (Metropolitan Area Network)
- **Area:** Satu kota
- **Jarak:** 1-50 km
- **Contoh:** Jaringan antar kampus, jaringan bank dalam satu kota
- **Perangkat:** Router, fiber optic

### 3. WAN (Wide Area Network)
- **Area:** Antar kota / negara / benua
- **Jarak:** Tidak terbatas
- **Contoh:** Internet, jaringan perusahaan antar cabang
- **Perangkat:** Router, satelit, fiber optic

<div class="highlight-box">
<strong>Cara mengingat:</strong>
LAN = kecil (satu gedung)
MAN = sedang (satu kota)
WAN = besar (antar negara)
</div>
        `
      },
      {
        id: "dasar-3",
        title: "Perangkat Jaringan",
        summary: "Router, Switch, Access Point",
        content: `
## Perangkat Jaringan

### 1. Router
- **Fungsi:** Menghubungkan jaringan yang BERBEDA
- **Bekerja di:** Layer 3 (Network Layer)
- **Contoh:** Router rumah (yang punya WiFi)
- **Analogi:** Satpam yang mengatur lalu lintas antar komplek

### 2. Switch
- **Fungsi:** Menghubungkan perangkat dalam jaringan yang SAMA
- **Bekerja di:** Layer 2 (Data Link Layer)
- **Contoh:** Switch 8 port di lab komputer
- **Analogi:** Soket listrik bercabang di satu ruangan

### 3. Access Point (AP)
- **Fungsi:** Menyediakan koneksi WiFi
- **Bekerja di:** Layer 2
- **Contoh:** WiFi di sekolah, WiFi di cafe
- **Analogi:** Antena pemancar sinyal

### 4. Kabel UTP
- **Fungsi:** Kabel untuk menghubungkan perangkat (kabel LAN)
- **Konektor:** RJ45
- **Kategori:** Cat5e, Cat6 (semakin tinggi semakin cepat)

<div class="highlight-box">
<strong>Router vs Switch:</strong>
Router = hubungkan jaringan beda
Switch = hubungkan perangkat dalam satu jaringan
</div>
        `
      },
      {
        id: "dasar-4",
        title: "Topologi Jaringan",
        summary: "Star, Bus, Ring",
        content: `
## Topologi Jaringan

Topologi = bentuk / tata letak jaringan

### 1. Topologi Star (Bintang)
- Semua perangkat terhubung ke pusat (switch/hub)
- **Kelebihan:** Mudah diatur, jika 1 kabel putus yang lain tetap jalan
- **Kekurangan:** Butuh banyak kabel, bergantung pada pusat
- **Pemakaian:** Paling umum dipakai (sekolah, kantor)

### 2. Topologi Bus
- Semua perangkat terhubung ke 1 kabel utama (backbone)
- **Kelebihan:** Hemat kabel, simpel
- **Kekurangan:** Jika kabel utama putus, SEMUA mati
- **Pemakaian:** Jarang dipakai sekarang

### 3. Topologi Ring (Cincin)
- Perangkat terhubung membentuk lingkaran
- **Kelebihan:** Data mengalir satu arah, tidak ada tabrakan data
- **Kekurangan:** Jika 1 perangkat mati, semua terganggu
- **Pemakaian:** Jaringan token ring (sudah jarang)

<div class="highlight-box">
<strong>Yang paling sering dipakai:</strong> Topologi STAR, karena paling stabil dan mudah dikelola.
</div>
        `
      }
    ]
  },
  menengah: {
    title: "Level Menengah",
    color: "#f39c12",
    topics: [
      {
        id: "menengah-1",
        title: "IP Address (IPv4)",
        summary: "Memahami alamat IP",
        content: `
## IP Address (IPv4)

### Apa itu IP Address?
IP Address = alamat unik untuk setiap perangkat di jaringan.
Seperti **nomor rumah** agar data tahu kemana harus dikirim.

### Format IPv4
- Terdiri dari **4 oktet** dipisah titik
- Contoh: **192.168.1.1**
- Setiap oktet: 0-255 (8 bit)
- Total: **32 bit**

### Kelas IP Address

| Kelas | Rentang | Penggunaan |
|-------|---------|------------|
| A | 1.0.0.0 - 126.255.255.255 | Jaringan besar |
| B | 128.0.0.0 - 191.255.255.255 | Jaringan sedang |
| C | 192.0.0.0 - 223.255.255.255 | Jaringan kecil (paling umum) |

### IP Private (Lokal)
IP yang hanya bisa dipakai di jaringan lokal:
- **10.x.x.x** (Kelas A private)
- **172.16.x.x - 172.31.x.x** (Kelas B private)
- **192.168.x.x** (Kelas C private) ← paling sering dipakai

### IP Public vs Private
- **Public:** Bisa diakses dari internet (unik di seluruh dunia)
- **Private:** Hanya bisa diakses di jaringan lokal

<div class="highlight-box">
<strong>IP yang sering kamu lihat:</strong> 192.168.1.1 (router rumah), 192.168.0.1, 192.168.1.100 (HP/laptop)
</div>
        `
      },
      {
        id: "menengah-2",
        title: "Subnetting",
        summary: "Membagi jaringan menjadi lebih kecil",
        content: `
## Subnetting

### Apa itu Subnetting?
Subnetting = membagi jaringan besar menjadi jaringan-jaringan kecil (subnet).

### Kenapa Perlu Subnetting?
- Menghemat IP address
- Mempermudah pengelolaan jaringan
- Meningkatkan keamanan
- Mengurangi traffic jaringan

### Subnet Mask
Subnet mask menentukan bagian mana yang **Network** dan bagian mana yang **Host**.

Contoh: **192.168.1.0/24**
- /24 berarti 24 bit pertama = Network (192.168.1)
- 8 bit terakhir = Host (1-254)
- Total host yang bisa dipakai: **254 host**

### Subnet Mask Umum

| CIDR | Subnet Mask | Jumlah Host |
|------|-------------|-------------|
| /24 | 255.255.255.0 | 254 |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |
| /30 | 255.255.255.252 | 2 (point-to-point) |

### Cara Hitung Host
**Rumus:** 2^(32 - prefix) - 2

Contoh /26:
- 2^(32-26) - 2 = 2^6 - 2 = 64 - 2 = **62 host**

<div class="highlight-box">
<strong>Ingat:</strong> -2 karena ada Network ID (pertama) dan Broadcast IP (terakhir) yang tidak bisa dipakai untuk host.
</div>
        `
      },
      {
        id: "menengah-3",
        title: "OSI Layer (7 Layer)",
        summary: "Model referensi jaringan",
        content: `
## OSI Layer (7 Layer)

OSI Layer = model referensi bagaimana data berjalan dari pengirim ke penerima.

### 7 Layer OSI (dari bawah ke atas)

| Layer | Nama | Fungsi | Contoh |
|-------|------|--------|--------|
| 1 | Physical | Kabel, sinyal | UTP, Fiber, WiFi |
| 2 | Data Link | MAC Address, frame | Switch, Ethernet |
| 3 | Network | IP Address, routing | Router, IP |
| 4 | Transport | Port, koneksi | TCP, UDP |
| 5 | Session | Kelola sesi | Login session |
| 6 | Presentation | Format data | JPEG, MPEG, HTML |
| 7 | Application | Aplikasi pengguna | HTTP, FTP, DNS |

### Cara Menghafal
**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way
- **P**hysical
- **D**ata Link
- **N**etwork
- **T**ransport
- **S**ession
- **P**resentation
- **A**pplication

### Analogi Mengirim Surat
1. **Application** = Kamu menulis surat
2. **Presentation** = Surat diterjemahkan ke bahasa yang dimengerti
3. **Session** = Menentukan jadwal kirim
4. **Transport** = Memilih kurir (pos/reguler/express)
5. **Network** = Menentukan rute pengiriman
6. **Data Link** = Surat dimasukkan amplop + alamat
7. **Physical** = Surat diantar lewat jalan

<div class="highlight-box">
<strong>Yang paling sering dipakai di TKJ:</strong> Layer 1 (kabel), Layer 2 (switch/MAC), Layer 3 (router/IP), Layer 4 (port)
</div>
        `
      },
      {
        id: "menengah-4",
        title: "TCP/IP",
        summary: "Protokol komunikasi jaringan",
        content: `
## TCP/IP

### Apa itu TCP/IP?
TCP/IP = suite protokol yang digunakan untuk komunikasi di internet.

### Perbedaan TCP dan UDP

| | TCP | UDP |
|---|-----|-----|
| Koneksi | Ada (connection-oriented) | Tidak ada |
| Keandalan | Tinggi (ada ACK) | Rendah |
| Kecepatan | Lebih lambat | Lebih cepat |
| Urutan data | Terjamin | Tidak terjamin |
| Contoh | HTTP, FTP, Email | Streaming, VoIP, Game |

### TCP 3-Way Handshake
Sebelum kirim data, TCP melakukan "jabat tangan":
1. **SYN** - Pengirim: "Halo, mau koneksi"
2. **SYN-ACK** - Penerima: "Oke, aku siap"
3. **ACK** - Pengirim: "Mantap, mulai kirim"

### Port Umum

| Port | Protokol | Kegunaan |
|------|----------|----------|
| 20, 21 | FTP | Transfer file |
| 22 | SSH | Remote login aman |
| 23 | Telnet | Remote login (tidak aman) |
| 25 | SMTP | Kirim email |
| 53 | DNS | Resolusi nama |
| 80 | HTTP | Website |
| 443 | HTTPS | Website aman |
| 3389 | RDP | Remote desktop |

<div class="highlight-box">
<strong>Ingat:</strong>
TCP = andal, lambat, ada koneksi (kirim email, browsing)
UDP = cepat, tidak andal, tanpa koneksi (nonton YouTube, main game)
</div>
        `
      }
    ]
  },
  lanjut: {
    title: "Level Lanjut",
    color: "#e74c3c",
    topics: [
      {
        id: "lanjut-1",
        title: "Routing (Static Routing)",
        summary: "Mengatur jalur data antar jaringan",
        content: `
## Routing (Static Routing)

### Apa itu Routing?
Routing = proses menentukan jalur data dari sumber ke tujuan.

### Jenis Routing
1. **Static Routing** - Admin mengatur manual jalur routing
2. **Dynamic Routing** - Router otomatis cari jalur (OSPF, EIGRP, RIP)

### Static Routing
Dipakai untuk jaringan kecil dan sederhana.

**Format Command Cisco:**
\`\`\`
ip route [network tujuan] [subnet mask] [next hop / interface]
\`\`\`

### Contoh Kasus
Router A ingin terhubung ke jaringan 192.168.2.0/24 melalui Router B (IP: 10.0.0.2)

\`\`\`
RouterA(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2
\`\`\`

### Default Route (Gateway)
Untuk semua jaringan yang tidak diketahui:
\`\`\`
ip route 0.0.0.0 0.0.0.0 [next-hop]
\`\`\`

### Cara Kerja Routing
1. Router terima paket data
2. Cek **Routing Table** (tabel routing)
3. Cari network tujuan yang cocok
4. Kirim paket ke **next hop** (router berikutnya)
5. Ulangi sampai sampai tujuan

<div class="highlight-box">
<strong>Routing Table = "peta" yang dipakai router untuk menentukan kemana data harus dikirim.
</div>
        `
      },
      {
        id: "lanjut-2",
        title: "Switching Dasar",
        summary: "Cara kerja switch dan VLAN",
        content: `
## Switching Dasar

### Cara Kerja Switch
1. Terima frame dari port masuk
2. Baca **MAC Address tujuan**
3. Cek **MAC Address Table**
4. Kirim frame ke port yang sesuai
5. Jika tidak tahu → **broadcast** ke semua port (kecuali port asal)

### MAC Address Table
Tabel yang menyimpan hubungan MAC Address dengan port:

| MAC Address | Port |
|-------------|------|
| AA:BB:CC:11:22:33 | FastEthernet 0/1 |
| AA:BB:CC:44:55:66 | FastEthernet 0/2 |

### VLAN (Virtual LAN)
VLAN = membagi switch fisik menjadi beberapa switch logika.

**Keuntungan VLAN:**
- Memisahkan traffic jaringan
- Meningkatkan keamanan
- Mengurangi broadcast domain

**Contoh:**
- VLAN 10 = Departemen HR
- VLAN 20 = Departemen IT
- Keduanya di switch yang sama tapi tidak bisa saling akses langsung

### Command VLAN Cisco
\`\`\`
Switch(config)# vlan 10
Switch(config-vlan)# name HR
Switch(config)# interface fa0/1
Switch(config-if)# switchport access vlan 10
\`\`\`

<div class="highlight-box">
<strong>Switch vs Hub:</strong>
Switch = pintar (kirim ke port tujuan saja)
Hub = bodoh (kirim ke semua port)
</div>
        `
      },
      {
        id: "lanjut-3",
        title: "DHCP",
        summary: "Pembagian IP otomatis",
        content: `
## DHCP (Dynamic Host Configuration Protocol)

### Apa itu DHCP?
DHCP = protokol yang memberikan IP address **secara otomatis** ke perangkat yang bergabung ke jaringan.

### Tanpa DHCP vs Dengan DHCP
- **Tanpa DHCP:** Harus setting IP manual di setiap perangkat (ribet!)
- **Dengan DHCP:** Colok kabel / connect WiFi → langsung dapat IP

### Cara Kerja DHCP (DORA)
1. **Discover** - Client: "Ada DHCP server? Saya butuh IP!"
2. **Offer** - Server: "Nih, pakai IP 192.168.1.100 ya"
3. **Request** - Client: "Oke, saya pakai IP itu"
4. **Acknowledge** - Server: "Siap, IP sudah tercatat"

### Konfigurasi DHCP di Cisco Router
\`\`\`
Router(config)# ip dhcp pool LAN
Router(dhcp-config)# network 192.168.1.0 255.255.255.0
Router(dhcp-config)# default-router 192.168.1.1
Router(dhcp-config)# dns-server 8.8.8.8
\`\`\`

### DHCP vs Static IP
| | DHCP | Static |
|---|------|--------|
| Setting | Otomatis | Manual |
| Cocok untuk | Client (HP, laptop) | Server, router |
| IP berubah | Bisa | Tidak |

<div class="highlight-box">
<strong>Di rumah:</strong> Router WiFi kamu sudah jadi DHCP server. HP kamu connect WiFi langsung dapat IP otomatis.
</div>
        `
      },
      {
        id: "lanjut-4",
        title: "DNS",
        summary: "Menerjemahkan nama domain ke IP",
        content: `
## DNS (Domain Name System)

### Apa itu DNS?
DNS = sistem yang menerjemahkan **nama domain** (google.com) menjadi **IP Address** (142.250.80.46).

### Kenapa Perlu DNS?
Manusia lebih mudah ingat **nama** daripada **angka**.
- Ingat: google.com ✅
- Ingat: 142.250.80.46 ❌

### Cara Kerja DNS
1. Ketik google.com di browser
2. Komputer tanya ke DNS Server: "google.com IP-nya berapa?"
3. DNS Server jawab: "142.250.80.46"
4. Browser koneksi ke IP tersebut

### DNS Server Umum
| DNS | IP | Pemilik |
|-----|-----|---------|
| Google | 8.8.8.8 | Google |
| Cloudflare | 1.1.1.1 | Cloudflare |
| OpenDNS | 208.67.222.222 | Cisco |

### Command DNS di Cisco Router
\`\`\`
Router(config)# ip name-server 8.8.8.8
Router(config)# ip domain-lookup
\`\`\`

### Troubleshooting DNS
\`\`\`
nslookup google.com    (cek DNS di Windows)
ping google.com        (cek apakah nama bisa resolve)
\`\`\`

<div class="highlight-box">
<strong>Analogi:</strong> DNS = buku telepon. Kamu cari nama "Budi" → dapat nomor teleponnya.
</div>
        `
      },
      {
        id: "lanjut-5",
        title: "NAT",
        summary: "Menerjemahkan IP private ke public",
        content: `
## NAT (Network Address Translation)

### Apa itu NAT?
NAT = menerjemahkan IP **private** (lokal) menjadi IP **public** (internet).

### Kenapa Perlu NAT?
- IP private tidak bisa langsung ke internet
- Router punya 1 IP public tapi banyak perangkat di jaringan lokal
- NAT memungkinkan semua perangkat pakai 1 IP public

### Jenis NAT
1. **Static NAT** - 1 IP private = 1 IP public (1:1)
2. **Dynamic NAT** - Pool IP public untuk banyak IP private
3. **PAT (NAT Overload)** - Banyak IP private = 1 IP public dengan port berbeda (paling umum)

### Konfigurasi NAT di Cisco Router
\`\`\`
! Tentukan interface dalam (LAN) dan luar (WAN)
Router(config)# interface fa0/0
Router(config-if)# ip nat inside
Router(config)# interface fa0/1
Router(config-if)# ip nat outside

! Buat ACL untuk jaringan lokal
Router(config)# access-list 1 permit 192.168.1.0 0.0.0.255

! Aktifkan NAT
Router(config)# ip nat inside source list 1 interface fa0/1 overload
\`\`\`

<div class="highlight-box">
<strong>Contoh nyata:</strong> Router rumah kamu pakai NAT. HP kamu (192.168.1.10) bisa browsing internet melalui 1 IP public router.
</div>
        `
      }
    ]
  },
  pro: {
    title: "Level Pro",
    color: "#8e44ad",
    topics: [
      {
        id: "pro-1",
        title: "Konfigurasi Router",
        summary: "Setting router dari nol",
        content: `
## Konfigurasi Router Cisco

### Mode di Cisco IOS
1. **User Mode** (>) - Hanya bisa lihat, tidak bisa konfigurasi
2. **Privileged Mode** (#) - Bisa lihat semua, bisa save
3. **Global Config** (config)#) - Bisa konfigurasi router

### Konfigurasi Dasar Router
\`\`\`
! Masuk privileged mode
Router> enable

! Masuk global config
Router# configure terminal

! Set hostname
Router(config)# hostname RouterTKJ

! Set password enable
RouterTKJ(config)# enable secret kelas123

! Konfigurasi interface
RouterTKJ(config)# interface fa0/0
RouterTKJ(config-if)# ip address 192.168.1.1 255.255.255.0
RouterTKJ(config-if)# no shutdown
RouterTKJ(config-if)# exit

! Set banner
RouterTKJ(config)# banner motd #Selamat datang di Router TKJ#

! Save konfigurasi
RouterTKJ# copy running-config startup-config
\`\`\`

### Cek Konfigurasi
\`\`\`
show running-config    (lihat konfigurasi aktif)
show ip interface brief (lihat status interface)
show version           (lihat info router)
\`\`\`

<div class="highlight-box">
<strong>Tips:</strong> Selalu save konfigurasi dengan "copy running-config startup-config" agar tidak hilang saat router restart.
</div>
        `
      },
      {
        id: "pro-2",
        title: "Ping & Troubleshooting",
        summary: "Mendiagnosa masalah jaringan",
        content: `
## Ping dan Troubleshooting Jaringan

### Command Ping
Ping = mengirim paket kecil ke IP tujuan untuk mengecek koneksi.

\`\`\`
ping 192.168.1.1
\`\`\`

### Hasil Ping
- **Reply from...** = Berhasil, jaringan normal
- **Request timed out** = Gagal, tidak ada respon
- **Destination unreachable** = Tidak ada rute ke tujuan
- **Destination host unreachable** = Tidak bisa menjangkau host

### Troubleshooting Jaringan (Langkah demi Langkah)

**1. Cek koneksi fisik**
- Kabel terhubung?
- Lampu port menyala?

**2. Ping localhost**
\`\`\`
ping 127.0.0.1
\`\`\`
Jika gagal = masalah di perangkat sendiri

**3. Ping IP sendiri**
\`\`\`
ping 192.168.1.100
\`\`\`
Jika gagal = masalah IP configuration

**4. Ping gateway**
\`\`\`
ping 192.168.1.1
\`\`\`
Jika gagal = masalah koneksi ke router

**5. Ping internet**
\`\`\`
ping 8.8.8.8
\`\`\`
Jika gagal = masalah koneksi internet

**6. Ping nama domain**
\`\`\`
ping google.com
\`\`\`
Jika gagal tapi ping 8.8.8.8 berhasil = masalah DNS

### Command Troubleshooting Lainnya
| Command | Fungsi |
|---------|--------|
| ipconfig | Lihat IP di Windows |
| ifconfig | Lihat IP di Linux |
| tracert | Lihat jalur ke tujuan |
| nslookup | Cek DNS |
| netstat | Lihat koneksi aktif |

<div class="highlight-box">
<strong>Prinsip troubleshooting:</strong> Mulai dari yang paling dekat (diri sendiri) → keluar (internet). Jangan langsung salahkan internet!
</div>
        `
      },
      {
        id: "pro-3",
        title: "Keamanan Jaringan Dasar",
        summary: "Melindungi jaringan dari serangan",
        content: `
## Keamanan Jaringan Dasar

### Ancaman Jaringan
1. **Hacking** - Orang asing masuk ke jaringan
2. **Malware** - Virus, worm, trojan, ransomware
3. **Phishing** - Website/email palsu untuk mencuri data
4. **DDoS** - Membanjiri server dengan traffic palsu

### Cara Melindungi Jaringan

**1. Password Kuat**
- Minimal 8 karakter
- Kombinasi huruf, angka, simbol
- Ganti secara berkala

**2. Firewall**
- Memfilter traffic masuk/keluar
- Blokir port yang tidak perlu

\`\`\`
Router(config)# access-list 100 deny tcp any any eq 23
Router(config)# access-list 100 permit ip any any
\`\`\`

**3. Update Firmware**
- Selalu update router dan perangkat
- Patch keamanan terbaru

**4. Nonaktifkan Layanan Tidak Perlu**
\`\`\`
Router(config)# no ip http server
Router(config)# no cdp run
\`\`\`

**5. Gunakan SSH, Bukan Telnet**
- Telnet = tidak terenkripsi (bisa disadap)
- SSH = terenkripsi (aman)

\`\`\`
Router(config)# line vty 0 4
Router(config-line)# transport input ssh
\`\`\`

### Best Practice
- Ganti password default router
- Matikan WPS di WiFi
- Gunakan WPA2/WPA3 untuk WiFi
- Backup konfigurasi secara berkala

<div class="highlight-box">
<strong>Ingat:</strong> Keamanan jaringan = tanggung jawab bersama. Satu perangkat yang lemah bisa menjadi pintu masuk hacker.
</div>
        `
      }
    ]
  }
};