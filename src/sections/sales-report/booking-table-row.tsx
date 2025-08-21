// @mui
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';
// hooks
import { useRouter } from 'src/routes/hook';
import { format } from 'date-fns';
import { IBookingItem } from 'src/types/booking';
import { Link } from '@mui/material';
import { paths } from 'src/routes/paths';
import { getDecimalValue } from 'src/utils/format-number';
//

type Props = {
  selected: boolean;
  onEditRow: VoidFunction;
  row: IBookingItem;
  onSelectRow: VoidFunction;
  onDeleteRow: VoidFunction;
};

export default function SalesReportTableRow({
  row,
  selected,
  onEditRow,
  onSelectRow,
  onDeleteRow,
}: Props) {
  const {
    id,
    check_in,
    check_out,
    created_at,
    listing,
    reservation_code,
    paid_amount,
    guest,
    host,
    adult_count,
    children_count,
    host_pay_out,
    guest_service_charge,
    host_service_charge,
    infant_count,
    total_profit,
  } = row;

  const guestCounts = [
    {
      type: adult_count > 1 ? 'adults' : 'adult',
      count: adult_count,
    },
    {
      type: children_count > 1 ? 'children' : 'child',
      count: children_count,
    },
    {
      type: infant_count > 1 ? 'infants' : 'infant',
      count: infant_count,
    },
  ].filter((data) => data.count);

  const router = useRouter();

  return (
    <TableRow hover selected={selected}>
      <TableCell padding="checkbox">
        <Checkbox checked={selected} onClick={onSelectRow} />
      </TableCell>

      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <ListItemText
          primary={
            <Link href={`${paths.dashboard.user.root}/${guest.id}/edit`}>{guest.full_name}</Link>
          }
          secondary={guest.phone_number}
          primaryTypographyProps={{ typography: 'body2' }}
          secondaryTypographyProps={{ component: 'span', color: 'text.disabled' }}
        />
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <ListItemText
          primary={
            <Link href={`${paths.dashboard.user.root}/${host.id}/edit`}>{host.full_name}</Link>
          }
          secondary={host.phone_number}
          primaryTypographyProps={{ typography: 'body2' }}
          secondaryTypographyProps={{ component: 'span', color: 'text.disabled' }}
        />
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {format(new Date(check_in), 'yyyy-MM-dd')}
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        {format(new Date(check_out), 'yyyy-MM-dd')}
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>
        <ListItemText
          primary={format(new Date(created_at), 'yyyy-MM-dd')}
          secondary={format(new Date(created_at), 'h:mm a')}
          primaryTypographyProps={{ typography: 'body2' }}
          secondaryTypographyProps={{ component: 'span', color: 'text.disabled' }}
        />
      </TableCell>
      <TableCell sx={{ whiteSpace: 'wrap' }}>
        <Link href={`${paths.dashboard.listing.root}/${listing.id}`}>{listing.title}</Link>
      </TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>{reservation_code}</TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>৳ {getDecimalValue(paid_amount)}</TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>৳ {getDecimalValue(guest_service_charge)}</TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>৳ {getDecimalValue(host_service_charge)}</TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>৳ {getDecimalValue(host_pay_out)}</TableCell>
      <TableCell sx={{ whiteSpace: 'nowrap' }}>৳ {getDecimalValue(total_profit)}</TableCell>

      <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
        <Tooltip title="Quick Edit" placement="top" arrow>
          <Button
            color="primary"
            onClick={() => {
              router.push(`/sales-report/${id}/details`);
            }}
          >
            Details
          </Button>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
}
