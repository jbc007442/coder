import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { toast, Toaster } from 'sonner';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  IconGripVertical,
  IconTrash,
  IconTerminal2,
  IconSearch,
  IconChevronRight,
  IconChevronLeft,
  IconDatabase,
  IconEdit,
  IconActivity,
} from '@tabler/icons-react';

const API_URL = 'http://localhost:3001/users';


const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const characters = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890';
    const charArray = characters.split('');
    const fontSize = 16;
    const columns = width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      // Use light semi-transparent white for the trail
      ctx.fillStyle = 'rgba(253, 253, 253, 0.1)';
      ctx.fillRect(0, 0, width, height);

      // Soft emerald-gray for the "ghost" code
      ctx.fillStyle = '#10b981';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50); // Slower speed for light mode
    return () => clearInterval(interval);
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-10 pointer-events-none" />;
};

function DragHandle({ id }) {
  const { attributes, listeners } = useSortable({ id });
  return (
    <div
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-emerald-500 transition-colors p-2"
    >
      <IconGripVertical size={18} />
    </div>
  );
}

function DraggableRow({ user, onDelete, onOpenDrawer }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({ id: user.id });
  return (
    <TableRow
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`group border-b border-slate-100 transition-colors hover:bg-emerald-50/30 ${
        isDragging ? 'opacity-50 z-50 bg-white shadow-xl' : ''
      }`}
    >
      <TableCell className="w-[50px]">
        <DragHandle id={user.id} />
      </TableCell>
      <TableCell className="font-mono text-[10px] text-slate-400">
        ID_{user.id.toString().slice(0, 4)}
      </TableCell>
      <TableCell>
        <button
          onClick={() => onOpenDrawer(user)}
          className="font-black text-slate-900 uppercase tracking-tighter hover:text-emerald-600 flex items-center gap-2 group/btn"
        >
          <IconEdit
            size={14}
            className="opacity-0 group-hover/btn:opacity-100 transition-opacity"
          />
          {user.name}
        </button>
      </TableCell>
      <TableCell className="font-mono text-xs text-slate-500">{user.email}</TableCell>
      <TableCell className="text-right">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(user.id)}
          className="hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <IconTrash size={18} />
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default function AllUser() {
  const [users, setUsers] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor)
  );

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch {
      toast.error('STDOUT: ERROR - Fetch sequence failed');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('STDOUT: SUCCESS - Node purged');
    } catch {
      toast.error('STDOUT: FATAL - Delete access denied');
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const oldIndex = users.findIndex((u) => u.id === active.id);
      const newIndex = users.findIndex((u) => u.id === over.id);
      setUsers(arrayMove(users, oldIndex, newIndex));
    }
  };

  const openDrawer = (user) => {
    setCurrentUser(user);
    setDrawerOpen(true);
  };

  const updateUser = async () => {
    try {
      await axios.put(`${API_URL}/${currentUser.id}`, currentUser);
      setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? currentUser : u)));
      toast.success('STDOUT: SUCCESS - Registry updated');
      setDrawerOpen(false);
    } catch {
      toast.error('STDOUT: FATAL - Patch error');
    }
  };

  return (
    <div className="min-h-screen bg-gauze-emerald font-mono p-6 sm:p-12 relative overflow-hidden">
      <Toaster position="top-right" richColors />
      <MatrixBackground />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header Module */}
        <div className="mb-10 border-l-4 border-slate-900 pl-6">
          <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">
            <IconTerminal2 size={14} /> root@registry:~$ fetch --all
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">
            System_<span className="text-emerald-600 italic">Registry</span>
          </h1>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 group">
            <IconSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors"
              size={18}
            />
            <input
              placeholder="QUERY_BY_NAME_OR_EMAIL..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-900 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all outline-none font-bold placeholder:text-slate-300"
            />
          </div>
        </div>

        {/* Laser Container for Table */}
        <div className="relative group p-[2px] rounded-2xl overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.05)]">
          <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#10b981_50%,transparent_55%,transparent_100%)]"></div>

          <div className="relative bg-white/90 backdrop-blur-md border-2 border-slate-900 rounded-2xl overflow-hidden">
            <div className="bg-slate-900 px-5 py-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                registry_entries.csv
              </span>
              <IconDatabase size={14} className="text-slate-700" />
            </div>

            <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
              modifiers={[restrictToVerticalAxis]}
              sensors={sensors}
            >
              <SortableContext
                items={paginatedUsers.map((u) => u.id)}
                strategy={verticalListSortingStrategy}
              >
                <Table>
                  <TableHeader className="bg-slate-50 border-b-2 border-slate-900">
                    <TableRow>
                      <TableHead className="w-[80px] text-[10px] font-black uppercase text-slate-400">
                        Move
                      </TableHead>
                      <TableHead className="w-[100px] text-[10px] font-black uppercase text-slate-400">
                        Hex_ID
                      </TableHead>
                      <TableHead className="text-[10px] font-black uppercase text-slate-400">
                        Node_Alias
                      </TableHead>
                      <TableHead className="text-[10px] font-black uppercase text-slate-400">
                        Network_Addr
                      </TableHead>
                      <TableHead className="text-right text-[10px] font-black uppercase text-slate-400">
                        Purge
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedUsers.length ? (
                      paginatedUsers.map((user) => (
                        <DraggableRow
                          key={user.id}
                          user={user}
                          onDelete={deleteUser}
                          onOpenDrawer={openDrawer}
                        />
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-20 italic text-slate-400">
                          // No active nodes found matching the query
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </SortableContext>
            </DndContext>
          </div>
        </div>

        {/* Pagination Console */}
        <div className="mt-10 flex items-center justify-between">
          <div className="flex gap-3">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="p-4 bg-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 disabled:opacity-20 active:translate-y-1 active:shadow-none transition-all"
            >
              <IconChevronLeft size={20} />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="p-4 bg-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 disabled:opacity-20 active:translate-y-1 active:shadow-none transition-all"
            >
              <IconChevronRight size={20} />
            </button>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Pointer_Location
            </div>
            <div className="text-xl font-black text-slate-900">
              PAGE_{page} // {totalPages}
            </div>
          </div>
        </div>
      </div>

      {/* Registry Edit Console (Drawer) */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="bg-white border-t-4 border-slate-900 font-mono">
          <div className="mx-auto w-full max-w-lg">
            <DrawerHeader className="border-b border-slate-100 pb-6">
              <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                <IconActivity size={14} /> session::PATCH_REGISTRY
              </div>
              <DrawerTitle className="text-3xl font-black uppercase tracking-tighter">
                Edit_Entry
              </DrawerTitle>
            </DrawerHeader>

            <div className="p-8 space-y-8">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-slate-400">
                  $ node_alias
                </Label>
                <Input
                  value={currentUser?.name || ''}
                  onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                  className="h-14 border-2 border-slate-100 focus:border-slate-900 rounded-none font-bold text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-slate-400">
                  $ network_address
                </Label>
                <Input
                  value={currentUser?.email || ''}
                  onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                  className="h-14 border-2 border-slate-100 focus:border-slate-900 rounded-none font-bold text-lg"
                />
              </div>
            </div>

            <DrawerFooter className="flex flex-row gap-4 p-8 border-t border-slate-100">
              <Button
                onClick={updateUser}
                className="flex-1 h-16 bg-slate-900 hover:bg-emerald-600 text-white rounded-none font-black uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(16,185,129,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                SYNC_CHANGES()
              </Button>
              <DrawerClose asChild>
                <Button
                  variant="outline"
                  className="h-16 border-2 border-slate-900 rounded-none font-black uppercase tracking-widest"
                >
                  ABORT
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}