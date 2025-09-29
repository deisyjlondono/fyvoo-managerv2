import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ColumnFilter =
    | { type: 'text', placeholder?: string }
    | { type: 'select', options: { label: string, value: string }[] };

interface DataTableProps<T> {
    title?: string;
    data: T[];
    columns: { key: keyof T, label: string, filter?: ColumnFilter }[];
    pageSize?: number;
    actionButtons?: React.ReactNode;
}

export function DataTable<T extends Record<string, unknown>>({ title, data, columns, pageSize = 10, actionButtons }: DataTableProps<T>) {
    const [filters, setFilters] = useState<Record<string, any>>({});
    const [page, setPage] = useState(1);

    const filteredData = useMemo(() => {
        return data.filter((row) =>
            columns.every((col) => {
                const filterVal = filters[col.key as string];
                if (!filterVal) return true; // si no hay filtro, mostrar todo

                const rowVal = String(row[col.key] ?? "").toLowerCase();
                return rowVal.includes(String(filterVal).toLowerCase());
            })
        );
    }, [data, filters, columns]);

    const totalPages = Math.ceil(filteredData.length / pageSize);
    const paginatedData = filteredData.slice((page - 1) * pageSize, page * pageSize);

    const handleFilterChange = (key: string, value: any) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setPage(1);
    };

    return (
        <div className="space-y-6">
            {(title || actionButtons) && (
                <div className="flex items-center justify-between">
                    {title && <h2 className="text-lg font-bold">{title}</h2>}
                    {actionButtons && <div>{actionButtons}</div>}
                </div>
            )}

            {/* filtros */}
            <div className="grid grid-cols-3 gap-4">
                {columns.map((col) =>
                    col.filter ? (
                        <div key={String(col.key)} className="flex flex-col gap-2">
                            <label className="text-sm font-medium">{col.label}</label>
                            {col.filter.type === "text" && (
                                <Input
                                    placeholder={col.filter.placeholder || `Filtrar por ${col.label}`}
                                    value={filters[col.key as string] || ""}
                                    onChange={(e) => handleFilterChange(col.key as string, e.target.value)}
                                />
                            )}
                            {col.filter.type === "select" && (
                                <Select
                                    value={filters[col.key as string] || ""}
                                    onValueChange={(val) => handleFilterChange(col.key as string, val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder={`Seleccionar ${col.label}`} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {col.filter.options.map((opt) => (
                                            <SelectItem key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        </div>
                    ) : null
                )}
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        {columns.map((col) => (
                            <TableHead key={String(col.key)}>{col.label}</TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedData.length > 0 ? (
                        paginatedData.map((row, i) => (
                            <TableRow key={i}>
                                {columns.map((col) => (
                                    <TableCell key={String(col.key)}>
                                        {row[col.key] as React.ReactNode ?? ""}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="text-center text-gray-500">
                                No hay resultados
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            href="#"
                            onClick={() => setPage((p) => Math.max(p - 1, 1))}
                        />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => (
                        <PaginationItem key={i}>
                            <PaginationLink href="#" isActive={page === i + 1} onClick={() => setPage(i + 1)}>
                                {i + 1}
                            </PaginationLink>
                        </PaginationItem>
                    ))}

                    <PaginationItem>
                        <PaginationNext
                            href="#"
                            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    )

}  