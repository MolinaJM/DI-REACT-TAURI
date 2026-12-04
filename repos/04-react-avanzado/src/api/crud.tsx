import { useState, useEffect, type FormEvent } from 'react';
import { invoke } from "@tauri-apps/api/core";

// Tipos compartidos
interface Usuario {
    id?: number;
    nombre: string;
    email: string;
    edad: number;
    createdAt?: string;
}

const COMANDO = "usuarios";

// Obtener todos los usuarios (READ)
const listarUsuarios = async (): Promise<Usuario[]> =>
    await invoke<Usuario[]>(`${COMANDO}_listar`);

// Crear un nuevo usuario (CREATE)
const crearUsuario = async (newUser: Omit<Usuario, "id" | "createdAt">): Promise<Usuario> =>
    await invoke<Usuario>(`${COMANDO}_crear`, { datos: newUser });

// Actualizar un usuario (UPDATE)
const actualizarUsuario = async (id: number, userData: Partial<Usuario>): Promise<Usuario> =>
    await invoke<Usuario>(`${COMANDO}_actualizar`, { id, datos: userData });

// Eliminar un usuario (DELETE)
const borrarUsuario = async (id: number): Promise<void> =>
    await invoke(`${COMANDO}_borrar`, { id });

function GestionUsuarios() {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState({ nombre: "", email: "", edad: 0 });
    const [editando, setEditando] = useState<Usuario | null>(null);

    const recargar = async () => {
        try {
            setUsuarios(await listarUsuarios());
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => { void recargar(); }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            if (editando) {
                await actualizarUsuario(editando.id!, form);
                setEditando(null);
            } else {
                await crearUsuario(form);
            }
            setForm({ nombre: "", email: "", edad: 0 });
            await recargar();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error");
        }
    };

    if (cargando) return <p>Cargando...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-6">Gestion de Usuarios</h2>

            <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 mb-8 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                    <input placeholder="Nombre" value={form.nombre}
                        onChange={e => setForm({...form, nombre: e.target.value})}
                        className="border rounded p-2" required />
                    <input placeholder="Email" type="email" value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        className="border rounded p-2" required />
                    <input placeholder="Edad" type="number" value={form.edad}
                        onChange={e => setForm({...form, edad: Number(e.target.value)})}
                        className="border rounded p-2" required />
                </div>
                <button type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                    {editando ? "Actualizar" : "Crear"}
                </button>
            </form>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-3 text-left">ID</th>
                        <th className="p-3 text-left">Nombre</th>
                        <th className="p-3 text-left">Email</th>
                        <th className="p-3 text-left">Edad</th>
                        <th className="p-3 text-left">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map(u => (
                        <tr key={u.id} className="border-t">
                            <td className="p-3">{u.id}</td>
                            <td className="p-3">{u.nombre}</td>
                            <td className="p-3">{u.email}</td>
                            <td className="p-3">{u.edad}</td>
                            <td className="p-3 space-x-2">
                                <button onClick={() => { setEditando(u); setForm(u); }}
                                    className="bg-yellow-500 text-white px-3 py-1 rounded">Editar</button>
                                <button onClick={() => borrarUsuario(u.id!).then(recargar).catch(err => setError(err instanceof Error ? err.message : "Error"))}
                                    className="bg-red-500 text-white px-3 py-1 rounded">Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GestionUsuarios;