## ROLES

### POST /roles
Membuat role baru.

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| name | string | Ya | maks 65 karakter, unik |
| description | string | Tidak | teks bebas |

```json
{ "name": "admin", "description": "Administrator" }
```

**Response 201**
```json
{
  "id": "uuid",
  "name": "admin",
  "description": "Administrator",
  "createdAt": "...",
  "updatedAt": "...",
  "deletedAt": null
}
```

| Status | Keterangan |
|---|---|
| 201 | Berhasil dibuat |
| 400 | Validasi gagal (name kosong atau lebih dari 65 karakter) |
| 409 | Nama role sudah ada |

### GET /roles
Daftar role, urut terbaru. Status: **200**.

### GET /roles/:id

| Parameter | Lokasi | Keterangan |
|---|---|---|
| id | path | UUID role |

| Status | Keterangan |
|---|---|
| 200 | Data role |
| 404 | Role tidak ditemukan |

### PUT /roles/:id
Mengubah role. Field `name` wajib dikirim.

| Status | Keterangan |
|---|---|
| 200 | Berhasil diubah |
| 400 | Validasi gagal |
| 404 | Role tidak ditemukan |
| 409 | Nama role dipakai role lain |

### DELETE /roles/:id
Soft delete (kolom `deleted_at` terisi).

**Response 200**
```json
{ "message": "Role <id> berhasil dihapus", "deletedId": "<id>" }
```

| Status | Keterangan |
|---|---|
| 200 | Berhasil dihapus |
| 404 | Role tidak ditemukan |

---

## PERMISSIONS

### POST /permissions
Membuat permission baru.

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| name | string | Ya | maks 65 karakter, unik |
| description | string | Tidak | teks bebas |

```json
{ "name": "create-user", "description": "Boleh membuat user" }
```

| Status | Keterangan |
|---|---|
| 201 | Berhasil dibuat |
| 400 | Validasi gagal |
| 409 | Nama permission sudah ada |

### GET /permissions
Daftar permission, urut terbaru. Status: **200**.

### GET /permissions/:id
| Status | Keterangan |
|---|---|
| 200 | Data permission |
| 404 | Permission tidak ditemukan |

### PUT /permissions/:id
Mengubah permission. Field `name` wajib dikirim.

| Status | Keterangan |
|---|---|
| 200 | Berhasil diubah |
| 400 | Validasi gagal |
| 404 | Permission tidak ditemukan |
| 409 | Nama permission dipakai permission lain |

### DELETE /permissions/:id
Soft delete.

**Response 200**
```json
{ "message": "Permission <id> berhasil dihapus", "deletedId": "<id>" }
```

| Status | Keterangan |
|---|---|
| 200 | Berhasil dihapus |
| 404 | Permission tidak ditemukan |

---

## ASSIGN

Catatan: nilai `permission` dan `role` pada contoh soal berupa angka (`1`) hanya sebagai ilustrasi. Pada implementasi, id memakai **UUID** sesuai entity.

### POST /role/:id/assign-permission
Menetapkan permission kepada role. Data disimpan di tabel penghubung `roles_permissions`.

| Parameter | Lokasi | Keterangan |
|---|---|---|
| id | path | UUID role |

**Request body**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| permission | string (UUID) | Ya | id permission yang sudah ada |

```json
{ "permission": "uuid-permission" }
```

**Response 201**
```json
{
  "message": "Permission berhasil ditetapkan ke role",
  "role_id": "uuid-role",
  "permission_id": "uuid-permission"
}
```

| Status | Keterangan |
|---|---|
| 201 | Permission berhasil ditetapkan |
| 400 | Validasi gagal (permission kosong atau bukan UUID) |
| 404 | Role atau permission tidak ditemukan |
| 409 | Permission sudah ditetapkan pada role ini |

**Contoh error 404**
```json
{ "message": "Permission <id> tidak ditemukan", "error": "Not Found", "statusCode": 404 }
```

### POST /user/:id/assign-role
Menetapkan role kepada user. Data disimpan di tabel penghubung `users_roles`.

| Parameter | Lokasi | Keterangan |
|---|---|---|
| id | path | UUID user |

**Request body**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| role | string (UUID) | Ya | id role yang sudah ada |

```json
{ "role": "uuid-role" }
```

**Response 201**
```json
{
  "message": "Role berhasil ditetapkan ke user",
  "user_id": "uuid-user",
  "role_id": "uuid-role"
}
```

| Status | Keterangan |
|---|---|
| 201 | Role berhasil ditetapkan |
| 400 | Validasi gagal (role kosong atau bukan UUID) |
| 404 | User atau role tidak ditemukan |
| 409 | Role sudah ditetapkan pada user ini |