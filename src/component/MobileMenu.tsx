"use client";
import React from "react";
export default function MobileMenu() {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <div className="">
            <div className="flex flex-col gap-[4.5px] cursor-pointer" onClick={() => setIsOpen((prev) => !prev)}>
                <div className={`w-6 h-1 bg-blue-500 rounded-sm transition-all duration-300 ${isOpen ? "rotate-45" : ""} origin-left ease-in-out duration-500`}/>
                <div className={`w-6 h-1 bg-blue-500 rounded-sm transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}/>
                <div className={`w-6 h-1 bg-blue-500 rounded-sm transition-all duration-300 ${isOpen ? "-rotate-45" : ""} origin-left ease-in-out duration-500`}/>
            </div>
            {isOpen && (
                <div className="absolute left-0 top-24 w-full h-[calc(100vh-96px)] bg-white flex flex-col items-center justify-center gap-8 font-medium shadow-md z-10">
                    <a href="/" className="text-gray-700 hover:text-blue-500">Home</a>
                    <a href="/" className="text-gray-700 hover:text-blue-500">Friends</a>
                    <a href="/" className="text-gray-700 hover:text-blue-500">Groups</a>
                    <a href="/" className="text-gray-700 hover:text-blue-500">Stories</a>
                    <a href="/" className="text-gray-700 hover:text-blue-500">Profile</a>
                    
                </div>
            )}
        </div>
    );
}