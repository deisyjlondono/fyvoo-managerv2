import { Button } from "@/components/ui/button";
import AppLayout from "@/layouts/app-layout";
import { Head, usePage } from "@inertiajs/react";
import { type BreadcrumbItem } from '@/types';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Clientes',
        href: '/clientes',
    },
];

export default function Index() {
    const page = usePage<{ customers: { id: number, nombre: string, estado: string, metodo: string, monto: number }[] }>();
    const { customers } = page.props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Clientes" />
            <Button>Agregar Cliente </Button>
            <Table>
                <TableCaption>Lista de Clientes</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">ID</TableHead>

                        <TableHead>Nombre</TableHead>
                        <TableHead>Documento</TableHead>
                        <TableHead>Telefono</TableHead>
                        <TableHead>Email</TableHead>
                        
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {customers.map((cliente) => (
                        <TableRow key={cliente.id}>
                            <TableCell className="font-medium">{cliente.id}</TableCell>
                            <TableCell>{cliente.Nombre}</TableCell>
                            <TableCell>{cliente.Documento}</TableCell>
                            <TableCell>{cliente.Telefono}</TableCell>
                            <TableCell>{cliente.Email}</TableCell>
                            
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </AppLayout>
    );
}