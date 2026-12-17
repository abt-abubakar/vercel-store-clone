"use client";
import { ChevronsLeft } from "lucide-react";
import Sidebar from "./Sidebar";
import { usePathname, useRouter  } from "next/navigation";
import CartPanel from "@/features/cart/components/CartPanel";
import  ChatPanel  from "@/features/chat/components/ChatDrawer";



export default function Header() {

  const pathname = usePathname();
  const router = useRouter();
  return (
    <header className="fixed flex h-16 z-40 w-full items-center justify-between bg-transparent px-8 text-white">
      {pathname === "/" ? (<Sidebar/>) : (<button onClick={() => router.back()} aria-label="Go back">
          <ChevronsLeft size={19} />
        </button>)}

      <div  className="absolute left-1/2 -translate-x-1/2">
        <img src="https://cdn.brandfetch.io/idDpCfN4VD/theme/light/symbol.svg?c=1dxbfHSJFAPEGdCLU4o5B" alt="Vercel Logo" className="h-6 w-6 object-contain" />
      </div>

      <div className="flex items-center gap-7">
        <ChatPanel />

        <CartPanel />
      </div>
    </header>
  );
}