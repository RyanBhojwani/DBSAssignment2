import PrepPageLayout from '@/components/PrepPageLayout';
import { prepContent } from '@/lib/prep-content';

export default function SWEPrepPage() {
  return <PrepPageLayout content={prepContent['swe']} />;
}
