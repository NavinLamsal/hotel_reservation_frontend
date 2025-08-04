"use client";

import * as React from "react";
import Link from "next/link";
import { Bookmark, LayoutDashboard, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import { Imperial_Script, Red_Hat_Display } from "next/font/google";
import { useAuth } from "@/providers/auth-provider";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "../ui/navigation-menu";
import { useRouter } from "next/navigation";
import { SignUpButton } from "../modals/signup-modal";
import { LoginButton } from "../modals/login-modal";

const imperialScript = Imperial_Script({
  weight: ["400"],
  subsets: ["latin"],
});

const red_hat_display = Red_Hat_Display({
  weight: ["400"],
  subsets: ["latin"],
});

const components = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard />,
  },
  {
    title: "Bookings",
    href: "/settings/change-password",
    icon: <Bookmark />,
  }
]

export function MainNav({meta}:{meta:any}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { logout, user } = useAuth()
  const router = useRouter()


  const navLinks = [
    { href: "/rooms", label: "Our Rooms" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <div className={`${red_hat_display.className} sticky top-0 z-50`}>
      <nav className="bg-primary text-black">
        <div className="mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            {/* Logo Image */}
            <Link href="/" className="flex items-center ">
              <Image
                src={meta?.logo??""}
                alt={meta?.name??"logo"}
                height={200}
                width={200}
                className="h-24 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center lg:space-x-20 md:space-x-9">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  scroll={true}
                  className="relative text-white hover:text-gray-300 text-sm transition-colors group uppercase"
                >
                  {link.label}
                  {/* Underline */}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* Book Now Button */}
            {user ? (
              <div>
<Link href="/booking">
              <div className="hidden md:block">
                <Button
                  variant="secondary"
                  className="bg-black text-white hover:bg-gray-900"
                >
                  BOOK NOW
                </Button>
              </div>
            </Link>
              <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className='text-base'>
                    Welcome,{" "}
                    <span className='text-secondary font-semibold'>
                      {user.name}
                    </span>
                    <Image
                      src={user?.profile_pic || "/a.jpg"}
                      alt='Logo'
                      width={200}
                      height={200}
                      className='h-10 w-10 rounded-full ml-2 '
                    />
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className='z-[200]'>
                    <ul className='grid gap-3 p-4 text-sm md:text-base md:min-w-[200px] pb-6'>
                      {components.map((component) => (
                        <Link
                          key={component.title}
                          href={component.href}
                          className='flex p-2  gap-2 items-center rounded-md
                   hover:bg-slate-300/30'
                        >
                          <span className=''>{component.icon}</span>
                          {component.title}
                        </Link>
                      ))}
                      <li
                        className='flex p-2 gap-2 items-center rounded-md
                  hover:bg-slate-300/30'
                        onClick={() =>
                          logout?.mutate(undefined, {
                            onSuccess: () => {
                              router.push("/")
                            },
                          })
                        }
                      >
                        <LogOut />
                        Log Out
                      </li>
                     

                      <Link
                        href='/upgrade'
                        className='
              flex items-center justify-center'
                      >
                        <button className='text-white text-sm md:text-base bg-secondary px-2 md:px-3 py-2 rounded-lg border-2 border-secondary hover:text-secondary hover:bg-white transition-all duration-300 w-full'>
                          Upgrade Now
                        </button>
                      </Link>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
              </div>
              
            ):(
              <div className='flex gap-5 items-center justify-center '>
              <SignUpButton />

              <LoginButton />
            </div>
            )}
            

            {/* Mobile Navigation */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>

                <SheetContent
                  aria-describedby="modal-description"
                  side="right"
                  className="bg-primary text-white"
                >
                  <SheetHeader>
                    <SheetTitle
                      className={`${imperialScript.className} text-white text-2xl`}
                    >
                      Beach and Bar
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col space-y-6 mt-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="relative text-lg hover:text-gray-300 transition-colors group"
                        onClick={() => setIsOpen(false)}
                      >
                        {link.label}
                        {/* Underline */}
                        <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
                      </Link>
                    ))}
                    <Button
                      variant="secondary"
                      className="bg-black text-white hover:bg-gray-900 w-full"
                    >
                      BOOK NOW
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
