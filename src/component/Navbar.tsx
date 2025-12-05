import Link from "next/link";
import MobileMenu from "./MobileMenu";
export default function Navbar() {
    return(
        <div className="h-24 flex items-center justify-between">
            {/* left */}
            <div className="">
                <Link href="/" className="font-bold text-xl text-blue-500">LAMARSOCIAL</Link>
            </div>
            {/* center */}
            <div className="hidden"></div>
             {/* right */}
            <div className="">
                <MobileMenu />
            </div>
        </div>
    )
    ;
    
}