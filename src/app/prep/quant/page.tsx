import PrepPageLayout from '@/components/PrepPageLayout';
import { prepContent } from '@/lib/prep-content';

export default function QuantPrepPage() {
  return <PrepPageLayout content={prepContent['quant']} />;
}
