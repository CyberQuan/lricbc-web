import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: '/special-event',
  title: '特別活動 Special Events',
  description: '小石城以馬內利華語浸信會的特別活動、外展報告與見證。Special events, outreach reports and testimonies from Little Rock Immanuel Chinese Baptist Church.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
