import PrepPageLayout from '@/components/PrepPageLayout';
import { prepContent } from '@/lib/prep-content';

export default function MLPrepPage() {
  return <PrepPageLayout content={prepContent['ml']} />;
}
