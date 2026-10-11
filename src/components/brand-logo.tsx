import logo from '@/assets/lace-logo.svg.asset.json';
import { cn } from '@/lib/utils';
export function BrandLogo({ className, navigation = false }: { className?: string; navigation?: boolean }) {
 return <img src={logo.url} width={990} height={1001} alt="LAĆE Tešica" className={cn(navigation ? 'navigation-logo h-19 w-19 object-contain' : 'size-16 rounded-sm bg-cream p-1 object-contain', className)} />;
}
