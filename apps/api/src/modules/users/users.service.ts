import { Injectable, OnModuleInit, NotFoundException, UnauthorizedException, ConflictException } from '@nestjs/common';
import { eq, or, sql } from 'drizzle-orm';
import { db } from '../../database/index.js';
import { users } from '../../database/schema.js';

export interface UserDto {
  nip: string;
  nama: string;
  email?: string;
  jabatan: string;
  unitKerja: string;
  password?: string;
  peran: string[];
  status?: 'Aktif' | 'Tidak Aktif' | 'Diproses';
}

const INITIAL_SEED_USERS = [
  {
    username: '199002272012101003',
    email: 'isnen.ghozali@ppatk.go.id',
    passwordHash: 'Password#2027!',
    namaLengkap: 'Isnen Hadi Al Ghozali',
    role: JSON.stringify(['BINCANG', 'Tim Perencanaan', 'Super Admin']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199002272012101003',
    status: 'Aktif' as const,
  },
  {
    username: '197103141998031001',
    email: 'ivan.yustiavandana@ppatk.go.id',
    passwordHash: 'PpatkPusat#2027',
    namaLengkap: 'Dr. Ivan Yustiavandana, S.H., LL.M.',
    role: JSON.stringify(['Approver Eselon I']),
    unitKerja: 'SETIA - Sekretariat Utama (Eselon I)',
    nip: '197103141998031001',
    status: 'Aktif' as const,
  },
  {
    username: '197508211999031002',
    email: 'alberd.sianipar@ppatk.go.id',
    passwordHash: 'Sestama#Aksi27',
    namaLengkap: 'Ir. Alberd Teddy Benhard Sianipar, S.I.K., M.H.',
    role: JSON.stringify(['Approver Eselon I']),
    unitKerja: 'SETIA - Sekretariat Utama (Eselon I)',
    nip: '197508211999031002',
    status: 'Aktif' as const,
  },
  {
    username: '197508211999031003',
    email: 'danang.hartono@ppatk.go.id',
    passwordHash: 'Tegas#Aksi2027',
    namaLengkap: 'Danang Tri Hartono, S.H., M.H.',
    role: JSON.stringify(['Approver Eselon I', 'BINCANG']),
    unitKerja: 'TEGAS - Deputi Bidang Strategi dan Kerja Sama (Eselon I)',
    nip: '197508211999031003',
    status: 'Aktif' as const,
  },
  {
    username: '198602231993031001',
    email: 'akhyar.effendi@ppatk.go.id',
    passwordHash: 'Patih#2027Diklat',
    namaLengkap: 'Akhyar Effendi, S.E., M.M.',
    role: JSON.stringify(['Approver Eselon II']),
    unitKerja: 'PATIH - Pusat Pendidikan dan Pelatihan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme',
    nip: '198602231993031001',
    status: 'Aktif' as const,
  },
  {
    username: '197604121999031001',
    email: 'fithriadi.muslim@ppatk.go.id',
    passwordHash: 'Kreasi#Regulasi27',
    namaLengkap: 'Dr. Fithriadi Muslim, S.H., M.H.',
    role: JSON.stringify(['Approver Eselon II']),
    unitKerja: 'KREASI - Direktorat Hukum dan Regulasi',
    nip: '197604121999031001',
    status: 'Aktif' as const,
  },
  {
    username: '198809152014022001',
    email: 'sari.wulandari@ppatk.go.id',
    passwordHash: 'Operator#Patih27',
    namaLengkap: 'Sari Wulandari, S.E.',
    role: JSON.stringify(['Operator Eselon II']),
    unitKerja: 'PATIH - Pusat Pendidikan dan Pelatihan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme',
    nip: '198809152014022001',
    status: 'Aktif' as const,
  },
  {
    username: '199201102018011001',
    email: 'adira@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Adira',
    jabatan: 'Analis Perencanaan Anggaran',
    role: JSON.stringify(['Operator Eselon I', 'Operator Eselon II']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199201102018011001',
    status: 'Aktif' as const,
  },
  {
    username: '199302152019011002',
    email: 'reza@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Reza',
    jabatan: 'Analis Perencanaan Anggaran',
    role: JSON.stringify(['Operator Eselon I', 'Operator Eselon II']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199302152019011002',
    status: 'Aktif' as const,
  },
  {
    username: '199403202020011003',
    email: 'ricky@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Ricky',
    jabatan: 'Analis Perencanaan Anggaran',
    role: JSON.stringify(['Operator Eselon I', 'Operator Eselon II']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199403202020011003',
    status: 'Aktif' as const,
  },
  {
    username: '199504252021011004',
    email: 'yusron@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Yusron',
    jabatan: 'Analis Perencanaan Anggaran',
    role: JSON.stringify(['Operator Eselon I', 'Operator Eselon II']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199504252021011004',
    status: 'Aktif' as const,
  },
  {
    username: '198705102012012001',
    email: 'nurul@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Nurul',
    jabatan: 'Koordinator Perencanaan & Evaluasi',
    role: JSON.stringify(['Approver Eselon I', 'Approver Eselon II', 'Tim Perencanaan', 'Tim Penganggaran', 'BINCANG', 'PEKA']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '198705102012012001',
    status: 'Aktif' as const,
  },
  {
    username: '198806152013011002',
    email: 'haidar@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Haidar',
    jabatan: 'Koordinator Penganggaran',
    role: JSON.stringify(['Approver Eselon I', 'Approver Eselon II', 'Tim Perencanaan', 'Tim Penganggaran', 'BINCANG', 'PEKA']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '198806152013011002',
    status: 'Aktif' as const,
  },
  {
    username: '198907202014012003',
    email: 'eka@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Eka',
    jabatan: 'Koordinator Penelaahan Kinerja',
    role: JSON.stringify(['Approver Eselon I', 'Approver Eselon II', 'Tim Perencanaan', 'Tim Penganggaran', 'BINCANG', 'PEKA']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '198907202014012003',
    status: 'Aktif' as const,
  },
  {
    username: '199008252015011004',
    email: 'khoirul@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Khoirul',
    jabatan: 'Auditor & Evaluator Kinerja',
    role: JSON.stringify(['Approver Eselon I', 'Approver Eselon II', 'Tim Perencanaan', 'Tim Penganggaran', 'BINCANG', 'PEKA']),
    unitKerja: 'PEKA - Inspektorat',
    nip: '199008252015011004',
    status: 'Aktif' as const,
  },
  {
    username: '199605122022012005',
    email: 'akhrinda@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Akhrinda',
    jabatan: 'Analis Perencanaan Anggaran',
    role: JSON.stringify(['Operator Eselon I', 'Operator Eselon II']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199605122022012005',
    status: 'Aktif' as const,
  },
  {
    username: '199109182016012006',
    email: 'fadya@ppatk.go.id',
    passwordHash: 'Bincang01',
    namaLengkap: 'Fadya',
    jabatan: 'Koordinator Perencanaan & Anggaran',
    role: JSON.stringify(['Approver Eselon I', 'Approver Eselon II', 'Tim Perencanaan', 'Tim Penganggaran', 'BINCANG', 'PEKA']),
    unitKerja: 'BINCANG - Biro Perencanaan dan Keuangan',
    nip: '199109182016012006',
    status: 'Aktif' as const,
  },
];

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly activeDeviceSessions = new Map<number, Set<string>>();

  async onModuleInit() {
    try {
      // Pastikan kolom jabatan tersedia & tipe kolom role adalah text (untuk multi-role)
      await db.execute(sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS jabatan text`);
      await db.execute(sql`ALTER TABLE users ALTER COLUMN role TYPE text`);

      await db.insert(users).values(INITIAL_SEED_USERS).onConflictDoNothing();
      console.log('✓ Synced seed users into PostgreSQL database');
    } catch (error) {
      console.error('Failed to auto-seed users table:', error);
    }
  }

  private mapRowToFrontend(row: typeof users.$inferSelect) {
    let peran: string[] = ['Operator Eselon II'];
    try {
      const parsed = JSON.parse(row.role);
      if (Array.isArray(parsed)) peran = parsed;
      else if (typeof row.role === 'string') peran = [row.role];
    } catch {
      if (row.role) peran = [row.role];
    }

    return {
      id: `USR-${String(row.id).padStart(2, '0')}`,
      dbId: row.id,
      nip: row.nip || row.username,
      nama: row.namaLengkap,
      email: row.email,
      jabatan: row.jabatan || row.unitKerja?.split(' - ')[1] || 'Pegawai PPATK',
      unitKerja: row.unitKerja || '',
      peran,
      status: row.status === 'Aktif' ? 'Online' : 'Offline',
      terakhirLogin: row.lastLogin ? new Date(row.lastLogin).toLocaleString('id-ID') : 'Belum pernah',
    };
  }

  async getActiveSessionCount(identifier: string | number, deviceId?: string) {
    let userId: number | undefined;
    if (typeof identifier === 'number' || /^\d+$/.test(String(identifier))) {
      const num = Number(identifier);
      if (this.activeDeviceSessions.has(num)) {
        userId = num;
      }
    }
    if (userId === undefined) {
      const cleanId = String(identifier).trim();
      const rows = await db
        .select({ id: users.id })
        .from(users)
        .where(or(eq(users.nip, cleanId), eq(users.username, cleanId)));
      userId = rows[0]?.id;
    }
    if (userId && deviceId?.trim()) {
      if (!this.activeDeviceSessions.has(userId)) {
        this.activeDeviceSessions.set(userId, new Set());
      }
      this.activeDeviceSessions.get(userId)!.add(deviceId.trim());
    }
    return {
      activeDeviceCount: userId ? this.activeDeviceSessions.get(userId)?.size || 1 : 1,
    };
  }

  async findAll() {
    const rows = await db.select().from(users).orderBy(users.id);
    return rows.map((r) => this.mapRowToFrontend(r));
  }

  async create(dto: UserDto) {
    const existing = await db
      .select()
      .from(users)
      .where(or(eq(users.username, dto.nip), eq(users.nip, dto.nip)));

    if (existing.length > 0) {
      throw new ConflictException('Pengguna dengan NIP tersebut sudah terdaftar.');
    }

    const emailSlug = dto.nama
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.+|\.+$/g, '');

    const [inserted] = await db
      .insert(users)
      .values({
        username: dto.nip,
        email: dto.email?.trim() || `${emailSlug || dto.nip}@ppatk.go.id`,
        passwordHash: dto.password || 'Ppatk#2027!',
        namaLengkap: dto.nama,
        jabatan: dto.jabatan || '',
        role: JSON.stringify(dto.peran || ['Operator Eselon II']),
        unitKerja: dto.unitKerja,
        nip: dto.nip,
        status: dto.status || 'Aktif',
      })
      .returning();

    return this.mapRowToFrontend(inserted);
  }

  async update(id: number, dto: Partial<UserDto>) {
    const updateData: any = {
      updatedAt: new Date(),
    };
    if (dto.nama) updateData.namaLengkap = dto.nama;
    if (dto.email) updateData.email = dto.email;
    if (dto.jabatan !== undefined) updateData.jabatan = dto.jabatan;
    if (dto.unitKerja !== undefined) updateData.unitKerja = dto.unitKerja;
    if (dto.peran) updateData.role = JSON.stringify(dto.peran);
    if (dto.password) updateData.passwordHash = dto.password;
    if (dto.status) updateData.status = dto.status;

    const [updated] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, id))
      .returning();

    if (!updated) {
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan.`);
    }
    return this.mapRowToFrontend(updated);
  }

  async remove(id: number) {
    const [deleted] = await db.delete(users).where(eq(users.id, id)).returning();
    if (!deleted) {
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan.`);
    }
    return { deleted: true, id };
  }

  async syncUsers(localUsers: UserDto[]) {
    if (!Array.isArray(localUsers) || localUsers.length === 0) {
      return this.findAll();
    }

    for (const u of localUsers) {
      if (!u.nip || !u.nama) continue;
      const emailSlug = u.nama
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '.')
        .replace(/^\.+|\.+$/g, '');

      await db
        .insert(users)
        .values({
          username: u.nip.trim(),
          email: `${emailSlug || u.nip.trim()}@ppatk.go.id`,
          passwordHash: u.password || 'Ppatk#2027!',
          namaLengkap: u.nama,
          jabatan: u.jabatan || '',
          role: JSON.stringify(u.peran || ['Operator Eselon II']),
          unitKerja: u.unitKerja || '',
          nip: u.nip.trim(),
          status: u.status || 'Aktif',
        })
        .onConflictDoNothing();
    }

    return this.findAll();
  }

  async login(identifier: string, password: string, deviceId?: string) {
    const cleanId = identifier.trim();
    const rows = await db
      .select()
      .from(users)
      .where(
        or(
          eq(users.nip, cleanId),
          eq(users.username, cleanId),
          eq(users.namaLengkap, cleanId)
        )
      );

    const user = rows[0];
    if (!user) {
      throw new UnauthorizedException('NIP atau Nama Pengguna tidak ditemukan.');
    }

    if (user.passwordHash !== password) {
      throw new UnauthorizedException('Password yang Anda masukkan salah.');
    }

    await db
      .update(users)
      .set({ lastLogin: new Date() })
      .where(eq(users.id, user.id));

    const sessionKey = deviceId?.trim() || `dev-${Date.now()}`;
    if (!this.activeDeviceSessions.has(user.id)) {
      this.activeDeviceSessions.set(user.id, new Set());
    }
    this.activeDeviceSessions.get(user.id)!.add(sessionKey);
    const activeDeviceCount = this.activeDeviceSessions.get(user.id)!.size;

    return {
      ...this.mapRowToFrontend(user),
      activeDeviceCount,
    };
  }
}
