import { useState } from 'react'
import {
  Users, Search, Filter, MoreVertical, X,
  ShieldCheck, User, ChevronDown, Mail,
  Ban, CheckCircle, Trash2, Eye
} from 'lucide-react'

type UserRole = 'student' | 'admin'
type UserStatus = 'active' | 'suspended'

interface AppUser {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  joinedAt: string
  lastActive: string
  applicationsCount: number
  college?: string
}

const MOCK_USERS: AppUser[] = [
  { id: 'u1', name: 'Priya Sharma',   email: 'priya@example.com',   role: 'student', status: 'active',    joinedAt: '2026-01-15', lastActive: '2026-06-11', applicationsCount: 12, college: 'IIT Bombay' },
  { id: 'u2', name: 'Rohit Menon',    email: 'rohit@example.com',   role: 'student', status: 'active',    joinedAt: '2026-02-02', lastActive: '2026-06-10', applicationsCount: 7,  college: 'VIT Vellore' },
  { id: 'u3', name: 'Anika Das',      email: 'anika@example.com',   role: 'student', status: 'active',    joinedAt: '2026-02-20', lastActive: '2026-06-08', applicationsCount: 19, college: 'BITS Pilani' },
  { id: 'u4', name: 'Admin User',     email: 'admin@hirepath.com',  role: 'admin',   status: 'active',    joinedAt: '2026-01-01', lastActive: '2026-06-11', applicationsCount: 0 },
  { id: 'u5', name: 'Kavya Reddy',    email: 'kavya@example.com',   role: 'student', status: 'active',    joinedAt: '2026-03-10', lastActive: '2026-06-09', applicationsCount: 4,  college: 'NIT Warangal' },
  { id: 'u6', name: 'Arjun Singh',    email: 'arjun@example.com',   role: 'student', status: 'suspended', joinedAt: '2026-03-15', lastActive: '2026-05-01', applicationsCount: 2,  college: 'DTU Delhi' },
  { id: 'u7', name: 'Meera Nair',     email: 'meera@example.com',   role: 'student', status: 'active',    joinedAt: '2026-04-01', lastActive: '2026-06-11', applicationsCount: 8,  college: 'COEP Pune' },
  { id: 'u8', name: 'Dev Patel',      email: 'dev@example.com',     role: 'student', status: 'active',    joinedAt: '2026-04-12', lastActive: '2026-06-07', applicationsCount: 15, college: 'Manipal' },
]

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

// ── User Row ─────────────────────────────────────────────────────
function UserRow({ user, onToggle }: { user: AppUser; onToggle: (id: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors group">
      {/* Avatar + name */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
            user.role === 'admin'
              ? 'bg-indigo-600 text-white'
              : 'bg-gradient-to-br from-violet-500 to-indigo-600 text-white'
          }`}>
            {user.name[0]}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">{user.name}</p>
            {user.college && <p className="text-[11px] text-slate-600">{user.college}</p>}
          </div>
        </div>
      </td>

      {/* Email */}
      <td className="px-3 py-3.5 hidden sm:table-cell">
        <span className="text-xs text-slate-400 font-mono">{user.email}</span>
      </td>

      {/* Role */}
      <td className="px-3 py-3.5">
        <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
          user.role === 'admin'
            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
            : 'bg-slate-700 text-slate-400'
        }`}>
          {user.role === 'admin' ? <ShieldCheck size={10} /> : <User size={10} />}
          {user.role}
        </span>
      </td>

      {/* Status */}
      <td className="px-3 py-3.5">
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
          user.status === 'active'
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
        }`}>
          <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          {user.status}
        </span>
      </td>

      {/* Apps */}
      <td className="px-3 py-3.5 hidden md:table-cell">
        <span className="text-xs text-slate-400">{user.applicationsCount}</span>
      </td>

      {/* Joined */}
      <td className="px-3 py-3.5 hidden lg:table-cell">
        <span className="text-xs text-slate-500">{fmtDate(user.joinedAt)}</span>
      </td>

      {/* Last active */}
      <td className="px-3 py-3.5 hidden lg:table-cell">
        <span className="text-xs text-slate-500">{fmtDate(user.lastActive)}</span>
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5">
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-white hover:bg-slate-700 cursor-pointer transition-colors opacity-0 group-hover:opacity-100"
          >
            <MoreVertical size={15} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-7 z-20 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden w-44">
                {[
                  { icon: Eye, label: 'View Profile', color: '' },
                  { icon: Mail, label: 'Send Email', color: '' },
                  {
                    icon: user.status === 'active' ? Ban : CheckCircle,
                    label: user.status === 'active' ? 'Suspend User' : 'Activate User',
                    color: user.status === 'active' ? 'text-amber-400' : 'text-emerald-400',
                    onClick: () => { onToggle(user.id); setMenuOpen(false) },
                  },
                  { icon: Trash2, label: 'Delete User', color: 'text-rose-400' },
                ].map(({ icon: Icon, label, color, onClick: act }) => (
                  <button
                    key={label}
                    onClick={act}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-slate-700 transition-colors cursor-pointer text-left ${color || 'text-slate-300'}`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </td>
    </tr>
  )
}

// ── Page ─────────────────────────────────────────────────────────
export default function AdminUsers() {
  const [users, setUsers] = useState(MOCK_USERS)
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' }
          : u
      )
    )
  }

  const filtered = users
    .filter((u) => filterRole === 'all' || u.role === filterRole)
    .filter((u) => filterStatus === 'all' || u.status === filterStatus)
    .filter((u) =>
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Users
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {users.length} registered users · {users.filter((u) => u.status === 'active').length} active
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Users',    val: users.length,                                           bg: 'bg-slate-800' },
          { label: 'Active',         val: users.filter((u) => u.status === 'active').length,      bg: 'bg-emerald-500/10 border border-emerald-500/20' },
          { label: 'Admins',         val: users.filter((u) => u.role === 'admin').length,         bg: 'bg-indigo-500/10 border border-indigo-500/20' },
          { label: 'Suspended',      val: users.filter((u) => u.status === 'suspended').length,   bg: 'bg-rose-500/10 border border-rose-500/20' },
        ].map(({ label, val, bg }) => (
          <div key={label} className={`${bg} rounded-xl px-4 py-3 flex items-center justify-between`}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-xl font-extrabold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{val}</p>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-300 cursor-pointer"><X size={13} /></button>}
          </div>

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-sm text-slate-300 rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
          >
            <option value="all">All roles</option>
            <option value="student">Students</option>
            <option value="admin">Admins</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-sm text-slate-300 rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>

          <p className="text-xs text-slate-600 ml-auto">{filtered.length} users</p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                {['User', 'Email', 'Role', 'Status', 'Apps', 'Joined', 'Last Active', ''].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-20 text-center">
                    <Users size={32} className="mx-auto text-slate-700 mb-3" />
                    <p className="text-sm text-slate-600">No users match your filters</p>
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <UserRow key={u.id} user={u} onToggle={toggleStatus} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
