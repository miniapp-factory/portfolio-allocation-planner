"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export default function PortfolioAllocationPlanner() {
  type Allocation = {
    id: string;
    token: string;
    percentage: number;
  };

  const [allocations, setAllocations] = useState<Allocation[]>([]);
  const [tokenInput, setTokenInput] = useState("");
  const [percentageInput, setPercentageInput] = useState("");
  const [editing, setEditing] = useState<Allocation | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const addAllocation = () => {
    if (!tokenInput || !percentageInput) return;
    const newAlloc: Allocation = {
      id: uuidv4(),
      token: tokenInput,
      percentage: Number(percentageInput),
    };
    setAllocations((prev) => [...prev, newAlloc]);
    setTokenInput("");
    setPercentageInput("");
  };

  const updateAllocation = () => {
    if (!editing) return;
    setAllocations((prev) =>
      prev.map((a) => (a.id === editing.id ? editing : a))
    );
    setEditing(null);
    setDialogOpen(false);
  };

  const deleteAllocation = (id: string) => {
    setAllocations((prev) => prev.filter((a) => a.id !== id));
  };

  const total = allocations.reduce((sum, a) => sum + a.percentage, 0);
  const exceeds = total > 100;

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-semibold text-center">
        Portfolio Allocation Planner
      </h1>

      <div className="flex flex-col gap-2">
        <Input
          placeholder="Token name"
          value={tokenInput}
          onChange={(e) => setTokenInput(e.target.value)}
        />
        <Input
          placeholder="Allocation %"
          type="number"
          value={percentageInput}
          onChange={(e) => setPercentageInput(e.target.value)}
        />
        <Button onClick={addAllocation}>Add Allocation</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Token</TableHead>
            <TableHead>Allocation %</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allocations.map((alloc) => (
            <TableRow key={alloc.id}>
              <TableCell>{alloc.token}</TableCell>
              <TableCell>{alloc.percentage}%</TableCell>
              <TableCell className="text-right space-x-2">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Edit Allocation</DialogTitle>
                      <DialogDescription>
                        Update the allocation percentage for {alloc.token}
                      </DialogDescription>
                    </DialogHeader>
                    <Input
                      type="number"
                      value={editing?.percentage ?? ""}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? { ...prev, percentage: Number(e.target.value) }
                            : null
                        )
                      }
                    />
                    <DialogFooter>
                      <Button
                        onClick={() => {
                          setEditing(alloc);
                          updateAllocation();
                        }}
                      >
                        Save
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteAllocation(alloc.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="text-center">
        <p>
          Total Allocation: <strong>{total}%</strong>
        </p>
        {exceeds && (
          <p className="text-destructive">
            Warning: Total allocation exceeds 100%!
          </p>
        )}
      </div>
    </div>
  );
}
