import { Button } from '@/components/ui/button';
import { Layers } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/50 h-16 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="h-9 w-9 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center rounded-lg shadow-lg">
                        <Layers className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex flex-col -space-y-0.5">
                        <span className="font-black text-xl tracking-tight uppercase text-slate-800">POS</span>
                        <span className="text-[7px] font-bold uppercase tracking-[0.35em] text-green-500">Validated Discipline</span>
                    </div>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {[
                        { name: 'Framework', href: '/methodology' },
                        { name: 'Impact', href: '/impact' }
                    ].map((item) => (
                        <Link key={item.name} href={item.href} className="text-sm font-bold uppercase tracking-wider text-slate-600 hover:text-green-600 hover:scale-105 transition-all duration-200 relative group">
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all duration-200"></span>
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <Link href="/login">
                        <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-lg h-9 px-5 text-[9px] font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 border border-green-400/30">
                            Try Now
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}