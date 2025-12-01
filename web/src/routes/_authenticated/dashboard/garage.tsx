import { createFileRoute } from '@tanstack/react-router'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/_authenticated/dashboard/garage')({
  component: Garage,
})

const vehicles = [
  {
    id: '1',
    name: 'Honda Vario 150',
    plateNumber: 'B 1234 XYZ',
    odometer: 15000,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Yamaha NMAX',
    plateNumber: 'B 5678 ABC',
    odometer: 8500,
    status: 'Maintenance',
  },
  {
    id: '3',
    name: 'Toyota Avanza',
    plateNumber: 'D 9012 DEF',
    odometer: 45000,
    status: 'Active',
  },
]

function Garage() {
  return (
    <div className='p-6 space-y-6'>
      <h1 className='text-3xl font-bold tracking-tight'>Garage</h1>
      <Card>
        <CardHeader>
          <CardTitle>My Vehicles</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption>A list of your registered vehicles.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Plate Number</TableHead>
                <TableHead>Odometer (km)</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className='font-medium'>{vehicle.name}</TableCell>
                  <TableCell>{vehicle.plateNumber}</TableCell>
                  <TableCell>{vehicle.odometer.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        vehicle.status === 'Active' ? 'default' : 'destructive'
                      }
                    >
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
