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
  IconSearch,
  IconTerminal2,
  IconDatabase,
  IconActivity,
  IconChevronLeft,
  IconChevronRight,
} from '@tabler/icons-react';

const API_URL = 'http://localhost:3001/laravelsyllabus';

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
      className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-red-500 transition-colors p-2"
    >
      <IconGripVertical size={18} />
    </div>
  );
}

function DraggableRow({ topic, onDelete, onOpenDrawer }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({ id: topic.id });

  return (
    <TableRow
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`group border-b border-slate-100 transition-colors hover:bg-red-50/30 ${
        isDragging ? 'opacity-50 z-50 bg-white shadow-xl border-2 border-red-500' : ''
      }`}
    >
      <TableCell className="w-[60px]">
        <DragHandle id={topic.id} />
      </TableCell>
      <TableCell>
        <button
          onClick={() => onOpenDrawer(topic)}
          className="font-black text-slate-900 uppercase tracking-tighter hover:text-red-600 text-left transition-colors"
        >
          {topic.title}
        </button>
      </TableCell>
      <TableCell className="max-w-[300px] truncate font-mono text-xs text-slate-500">
        // {topic.content.description}
      </TableCell>
      <TableCell className="text-right">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(topic.id)}
          className="hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <IconTrash size={18} />
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default function GetLaravel() {
  const [topics, setTopics] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor)
  );

  const fetchTopics = async () => {
    try {
      const res = await axios.get(API_URL);
      setTopics(res.data);
    } catch {
      toast.error('STDOUT: ERROR - Artisan_Syllabus stream failed');
    }
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const filteredTopics = topics.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.content.description.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTopics.length / pageSize);
  const paginatedTopics = filteredTopics.slice((page - 1) * pageSize, page * pageSize);

  const deleteTopic = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTopics((prev) => prev.filter((t) => t.id !== id));
      toast.success('STDOUT: SUCCESS - Module purged');
    } catch {
      toast.error('STDOUT: FATAL - Delete signal failed');
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setTopics((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const openDrawer = (topic) => {
    setCurrentTopic(JSON.parse(JSON.stringify(topic)));
    setDrawerOpen(true);
  };

  const updateTopic = async () => {
    try {
      await axios.put(`${API_URL}/${currentTopic.id}`, currentTopic);
      setTopics((prev) => prev.map((t) => (t.id === currentTopic.id ? currentTopic : t)));
      toast.success('STDOUT: SUCCESS - Roadmap recompiled');
      setDrawerOpen(false);
    } catch {
      toast.error('STDOUT: FATAL - Update failed');
    }
  };

  return (
    <div className="min-h-screen bg-gauze-red font-mono p-6 sm:p-12 relative overflow-hidden">
      <Toaster position="top-right" richColors />
      <MatrixBackground />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header Module */}
        <div className="mb-10 border-l-4 border-slate-900 pl-6">
          <div className="flex items-center gap-2 text-red-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">
            <IconTerminal2 size={14} /> root@artisan:~$ php artisan roadmap:list
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">
            Artisan_<span className="text-red-600 italic">Syllabus_Controller</span>
          </h1>
        </div>

        {/* Filter Action */}
        <div className="relative flex-1 group mb-8">
          <IconSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-500 transition-colors"
            size={18}
          />
          <input
            placeholder="QUERY_BY_ARTISAN_MODULE_TITLE..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-900 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all outline-none font-bold placeholder:text-slate-300"
          />
        </div>

        {/* Laser Table Terminal */}
        <div className="relative group p-[2px] rounded-2xl overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.05)]">
          <div className="absolute inset-[-1000%] animate-laser bg-[conic-gradient(from_0deg,transparent_0%,transparent_45%,#ef4444_50%,transparent_55%,transparent_100%)]"></div>

          <div className="relative bg-white/90 backdrop-blur-md border-2 border-slate-900 rounded-2xl overflow-hidden">
            <div className="bg-slate-900 px-5 py-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                <div className="w-2 h-2 rounded-full bg-slate-700" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                artisan_request_lifecycle.map
              </span>
              <IconDatabase size={14} className="text-slate-700" />
            </div>

            <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
              modifiers={[restrictToVerticalAxis]}
              sensors={sensors}
            >
              <Table>
                <TableHeader className="bg-slate-50 border-b-2 border-slate-900">
                  <TableRow>
                    <TableHead className="w-[80px] text-[10px] font-black uppercase text-slate-400">
                      Sort
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase text-slate-400">
                      Artisan_Topic
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase text-slate-400">
                      Lifecycle_Preview
                    </TableHead>
                    <TableHead className="text-right text-[10px] font-black uppercase text-slate-400">
                      Purge
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <SortableContext
                    items={paginatedTopics.map((t) => t.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    {paginatedTopics.length ? (
                      paginatedTopics.map((topic) => (
                        <DraggableRow
                          key={topic.id}
                          topic={topic}
                          onDelete={deleteTopic}
                          onOpenDrawer={openDrawer}
                        />
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-20 italic text-slate-400">
                          // No roadmap modules deployed
                        </TableCell>
                      </TableRow>
                    )}
                  </SortableContext>
                </TableBody>
              </Table>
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
              Stack_Pointer
            </div>
            <div className="text-xl font-black text-slate-900">
              OFFSET_{page} // {totalPages}
            </div>
          </div>
        </div>
      </div>

      {/* Drawer - Module Patch Console */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="bg-white border-t-4 border-slate-900 font-mono">
          <div className="mx-auto w-full max-w-lg p-8">
            <DrawerHeader className="px-0 pb-6 border-b border-slate-100 mb-8">
              <div className="flex items-center gap-2 text-red-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                <IconActivity size={14} /> session::PATCH_ARTISAN_ROADMAP
              </div>
              <DrawerTitle className="text-3xl font-black uppercase tracking-tighter">
                Update_Module
              </DrawerTitle>
            </DrawerHeader>

            {currentTopic && (
              <div className="space-y-8">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-400">
                    $ topic_headline
                  </Label>
                  <Input
                    value={currentTopic.title}
                    onChange={(e) => setCurrentTopic({ ...currentTopic, title: e.target.value })}
                    className="h-14 border-2 border-slate-100 focus:border-slate-900 rounded-none font-bold text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-400">
                    $ summary_log
                  </Label>
                  <Input
                    value={currentTopic.content.description}
                    onChange={(e) =>
                      setCurrentTopic({
                        ...currentTopic,
                        content: { ...currentTopic.content, description: e.target.value },
                      })
                    }
                    className="h-14 border-2 border-slate-100 focus:border-slate-900 rounded-none font-bold text-lg"
                  />
                </div>
              </div>
            )}

            <DrawerFooter className="flex flex-row gap-4 px-0 pt-10 mt-8 border-t border-slate-100">
              <Button
                onClick={updateTopic}
                className="flex-1 h-16 bg-slate-900 hover:bg-red-600 text-white rounded-none font-black uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(239,68,68,1)] active:translate-y-1 active:shadow-none transition-all"
              >
                SYNC_ARTISAN()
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
