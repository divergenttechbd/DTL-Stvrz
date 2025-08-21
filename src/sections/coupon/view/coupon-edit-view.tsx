// @mui
import Container from '@mui/material/Container';
// routes
import { paths } from 'src/routes/paths';
// _mock
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import { useSettingsContext } from 'src/components/settings';
//
import { useCallback, useEffect, useState } from 'react';
import CouponEditForm from '../coupon-edit-form';
import { getCoupon } from '../../../utils/queries/coupon';
import { ICouponItem } from '../../../types/coupon';

// ----------------------------------------------------------------------

type Props = {
  id: string;
};

export default function CouponEditView({ id }: Props) {
  const settings = useSettingsContext();
  const [currentCoupon, setCurrentCoupon] = useState<ICouponItem>();

  // profile details
  const getCouponDetails = useCallback(async () => {
    try {
      const res = await getCoupon(id);
      if (!res.success) throw res.data;
      setCurrentCoupon(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      getCouponDetails();
    }
  }, [getCouponDetails, id]);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        heading="Edit"
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },
          {
            name: 'Coupon List',
            href: paths.dashboard.coupon.root,
          },
          { name: 'Coupon Details' },
        ]}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <CouponEditForm currentCoupon={currentCoupon} getCouponDetails={getCouponDetails} />
    </Container>
  );
}
