
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Download,
  MoreHorizontal,
  Package,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Badge } from "@/shared/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

const initialItems = [
  { id: 1, name: "Milk", category: "Pantry", unit: "Litre", reorder: 10, stock: 22 },
  { id: 2, name: "Sugar", category: "Pantry", unit: "Kg", reorder: 5, stock: 14 },
  { id: 3, name: "Coffee Beans", category: "Pantry", unit: "Kg", reorder: 5, stock: 3 },
  { id: 4, name: "Tea Bag", category: "Pantry", unit: "Box", reorder: 2, stock: 8 },
  { id: 5, name: "M-Fold", category: "Hygiene", unit: "Pack", reorder: 10, stock: 15 },
  { id: 6, name: "Toilet Roll", category: "Hygiene", unit: "Pack", reorder: 8, stock: 4 },
  { id: 7, name: "Lemon Tea", category: "Pantry", unit: "Box", reorder: 2, stock: 0 },
];

type Item = (typeof initialItems)[number];

function getStatus(stock: number, reorder: number) {
  if (stock === 0) return "Out of Stock";
  if (stock <= reorder) return "Low Stock";
  return "In Stock";
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "In Stock": "bg-green-50 text-green-700 border-green-200",
    "Low Stock": "bg-amber-50 text-amber-700 border-amber-200",
    "Out of Stock": "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <Badge variant="outline" className={styles[status]}>
      {status}
    </Badge>
  );
}

export default function ItemsTable() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ||
        getStatus(item.stock, item.reorder) === status;

      return matchesSearch && matchesStatus;
    });
  }, [items, search, status]);

  const stats = {
    total: items.length,
    inStock: items.filter(
      (i) => getStatus(i.stock, i.reorder) === "In Stock"
    ).length,
    lowStock: items.filter(
      (i) => getStatus(i.stock, i.reorder) === "Low Stock"
    ).length,
    outOfStock: items.filter((i) => i.stock === 0).length,
  };

  const exportCSV = () => {
    const header = ["Item Name", "Category", "Unit", "Reorder Level", "Current Stock", "Status"];
    const rows = filteredItems.map((i) => [
      i.name, i.category, i.unit, i.reorder, i.stock,
      getStatus(i.stock, i.reorder),
    ]);

    const csv = [header, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "inventory-items.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const deleteItem = (id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Inventory Items
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage consumables, categories, units and reorder thresholds.
          </p>
        </div>

        <Button className="gap-2">
          <Plus size={17} />
          Add New Item
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Items", value: stats.total, icon: Package },
          { title: "In Stock", value: stats.inStock, icon: Package },
          { title: "Low Stock", value: stats.lowStock, icon: Package },
          { title: "Out of Stock", value: stats.outOfStock, icon: Package },
        ].map((stat) => (
          <Card key={stat.title}>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  {stat.value}
                </h2>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <stat.icon size={22} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Items Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <CardTitle>Items Register</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                View and manage all inventory items.
              </p>
            </div>
            <Button variant="outline" onClick={exportCSV}>
              <Download size={16} className="mr-2" />
              Export CSV
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {/* Toolbar */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-10 rounded-md border bg-background px-3 text-sm"
            >
              <option value="All">All Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Reorder Level</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.name}
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.unit}</TableCell>
                      <TableCell>{item.reorder}</TableCell>
                      <TableCell className="font-medium">
                        {item.stock}
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          status={getStatus(item.stock, item.reorder)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal size={18} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit Item
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => deleteItem(item.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Item
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-32 text-center text-muted-foreground"
                    >
                      No inventory items found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Showing {filteredItems.length} of {items.length} items
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
