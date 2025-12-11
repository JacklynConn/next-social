import Link from "next/link";
import MobileMenu from "./MobileMenu";
export default function Navbar() {
    return (
        <div className="h-24 flex items-center justify-between">
            {/* left */}
            <div className="md:hidden lg:block w-[20%]">
                <Link href="/" className="font-bold text-xl text-blue-500">LAMARSOCIAL</Link>
            </div>
            {/* center */}
            <div className="hidden md:flex w-[50%] text-sm">
                {/* link */}
                <div className="flex gap-4 text-gray-600">
                    <Link href="/" className="flex items-center gap-2">
                        <img src="/home.png" alt="Homepage" width={16} height={16} className="w-4 h-4" />
                        <span>Homepage</span>
                    </Link>

                    <Link href="/" className="flex items-center gap-2">
                        <img src="/friends.png" alt="Friends" width={16} height={16} className="w-4 h-4" />
                        <span>Friends</span>
                    </Link>

                    <Link href="/" className="flex items-center gap-2">
                        <img src="/stories.png" alt="Stories" width={16} height={16} className="w-4 h-4" />
                        <span>Stories</span>
                    </Link>
                </div>
            </div>
            {/* right */}
            <div className="w-[30%] flex justify-end items-center xl:gap-8">
                <MobileMenu />
            </div>
        </div>
    );

}