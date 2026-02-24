import { Badge } from '../../../shared/components/Badge';
import type { OrderStatus } from '../../../shared/lib/types';
import { STATUS_TONE } from '../constants';
import { useTranslation } from '../../i18n/LanguageContext';

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
  const { t } = useTranslation();
  return <Badge tone={STATUS_TONE[status]}>{t(status)}</Badge>;
};
