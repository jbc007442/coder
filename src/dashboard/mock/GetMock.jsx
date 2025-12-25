import React, { useEffect, useState } from 'react';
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
import { IconGripVertical, IconTrash, IconSearch } from '@tabler/icons-react';

const API_URL = 'http://localhost:3001/examTypes';

/* ---------------- Drag Handle ---------------- */
function DragHandle({ id }) {
  const { attributes, listeners } = useSortable({ id });
  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="cursor-grab active:cursor-grabbing hover:bg-transparent"
    >
      <IconGripVertical size={18} />
    </Button>
  );
}

/* ---------------- Draggable Row ---------------- */
function DraggableRow({ exam, onDelete, onOpenDrawer }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({ id: exam.id });

  return (
    <TableRow
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
    >
      <TableCell className="w-12">
        <DragHandle id={exam.id} />
      </TableCell>

      <TableCell className="font-medium">
        <Button variant="link" className="p-0 h-auto" onClick={() => onOpenDrawer(exam)}>
          {exam.name}
        </Button>
      </TableCell>

      <TableCell>{exam.duration}</TableCell>

      <TableCell>{exam.questions?.length || 0}</TableCell>

      <TableCell className="text-right">
        <Button variant="ghost" size="icon" onClick={() => onDelete(exam.id)}>
          <IconTrash size={18} className="text-red-600" />
        </Button>
      </TableCell>
    </TableRow>
  );
}

/* ---------------- MAIN ---------------- */
export default function GetMock() {
  const [mocks, setMocks] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentMock, setCurrentMock] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor)
  );

  /* ---------------- FETCH ---------------- */
  const fetchMocks = async () => {
    try {
      const res = await axios.get(API_URL);
      setMocks(res.data);
    } catch {
      toast.error('Failed to load mocks');
    }
  };

  useEffect(() => {
    fetchMocks();
  }, []);

  /* ---------------- FILTER + PAGINATION ---------------- */
  const filteredMocks = mocks.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredMocks.length / pageSize);
  const paginatedMocks = filteredMocks.slice((page - 1) * pageSize, page * pageSize);

  /* ---------------- DELETE ---------------- */
  const deleteMock = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMocks((prev) => prev.filter((m) => m.id !== id));
      toast.success('Mock deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  /* ---------------- DND ---------------- */
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setMocks((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  /* ---------------- EDIT ---------------- */
  const openDrawer = (exam) => {
    setCurrentMock(JSON.parse(JSON.stringify(exam)));
    setDrawerOpen(true);
  };

  const updateMock = async () => {
    try {
      await axios.put(`${API_URL}/${currentMock.id}`, currentMock);
      setMocks((prev) => prev.map((m) => (m.id === currentMock.id ? currentMock : m)));
      toast.success('Mock updated');
      setDrawerOpen(false);
    } catch {
      toast.error('Update failed');
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Toaster position="bottom-center" richColors />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold">Mock Exam Manager</h2>
          <p className="text-sm text-muted-foreground">Manage mock exams used in assessments</p>
        </div>

        <div className="relative w-full md:w-72">
          <IconSearch
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            className="pl-10"
            placeholder="Search mock..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
        sensors={sensors}
      >
        <div className="border rounded-md">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-12">Order</TableHead>
                <TableHead>Mock Name</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Questions</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              <SortableContext
                items={paginatedMocks.map((m) => m.id)}
                strategy={verticalListSortingStrategy}
              >
                {paginatedMocks.length ? (
                  paginatedMocks.map((exam) => (
                    <DraggableRow
                      key={exam.id}
                      exam={exam}
                      onDelete={deleteMock}
                      onOpenDrawer={openDrawer}
                    />
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                      No mock exams found
                    </TableCell>
                  </TableRow>
                )}
              </SortableContext>
            </TableBody>
          </Table>
        </div>
      </DndContext>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6">
          <p className="text-sm text-muted-foreground">
            Showing {paginatedMocks.length} of {filteredMocks.length}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
            >
              Previous
            </Button>
            <span className="text-sm font-medium">
              {page} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Drawer */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <div className="max-w-2xl mx-auto w-full">
            <DrawerHeader>
              <DrawerTitle>Edit Mock Exam</DrawerTitle>
            </DrawerHeader>

            {currentMock && (
              <div className="grid gap-6 p-6">
                <div>
                  <Label>Mock Name</Label>
                  <Input
                    value={currentMock.name}
                    onChange={(e) => setCurrentMock({ ...currentMock, name: e.target.value })}
                  />
                </div>

                <div>
                  <Label>Duration</Label>
                  <Input
                    value={currentMock.duration}
                    onChange={(e) => setCurrentMock({ ...currentMock, duration: e.target.value })}
                  />
                </div>
              </div>
            )}

            <DrawerFooter className="flex justify-end gap-3 pb-8">
              <DrawerClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DrawerClose>
              <Button onClick={updateMock}>Save Changes</Button>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
