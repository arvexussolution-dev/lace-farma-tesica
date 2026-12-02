import { localMedia } from "@/lib/local-media";
const logo = localMedia["lace-logo.svg"];
import { cn } from '@/lib/utils';
export function BrandLogo({ className, navigation = false }: { className?: string; navigation?: boolean }) {
 return <img src={logo.url} width={990} height={1001} alt="LAĆE Tešica" className={cn(navigation ? 'navigation-logo h-19 w-19 object-contain' : 'size-20 object-contain', className)} />;
}
