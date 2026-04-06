import PrepPageLayout from '@/components/PrepPageLayout';
import { prepContent } from '@/lib/prep-content';

export default function DataSciencePrepPage() {
  return <PrepPageLayout content={prepContent['data-science']} />;
}
