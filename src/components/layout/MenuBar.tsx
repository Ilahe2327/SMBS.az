import React from 'react'
import logo from '../../assets/logo.png'

import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Menu, XIcon } from 'lucide-react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Link } from 'react-router-dom'

function MenuBar() {
    return (
        <Sheet>
            <SheetTrigger > <button className='bg-gradient-to-br from-blue-700 to-green-600 px-4 py-2 sm:px-6 sm:py-3  mt-4 flex items-center justify-center text-[15px] text-white font-bold gap-3 rounded-full cursor-pointer hover:scale-105 duration-500 hover:shadow-2xl hover:from-blue-600 hover:to-green-700'>
                <Menu size={20} className='text-white text-lg font-black' />
                <span className='hidden sm:inline'>Menyu</span>
            </button></SheetTrigger>
            <SheetContent className='max-w-md w-full h-screen flex flex-col md:px-7 py-5 gap-5 text-white text-3xl' style={{
                background: 'linear-gradient(140deg,rgba(28, 49, 94, 1) 23%, rgba(27, 56, 140, 1) 49%, rgba(28, 49, 94, 1) 76%, rgba(28, 49, 94, 1) 100%'
            }}>
                <SheetHeader className='text-white h-screen w-full'>
                    <div className='flex items-center justify-between mb-4'>
                        <img src={logo} alt="logoImage" className='h-12 w-12  sm:h-16 sm:w-16 rounded-2xl border-t-0 border-[rgba(226,232,240,0.3)] shadow-xl' />
                        <SheetClose asChild>
                            <button className='text-white bg-white/20 p-2 rounded-full transition-transform duration-300 hover:rotate-90'>
                                <XIcon size={18} />
                            </button>
                        </SheetClose>
                    </div>
                    <hr className="w-full border-white/40" />
                    <SheetDescription className='mt-10 p-3 md:p-5 overflow-y-auto hide-scrollbar'>
                        <Accordion type="single" collapsible >
                            <AccordionItem value="item-1" className='data-[state=closed] !border-0'>
                                <AccordionTrigger iconClassName="!text-white" className='!text-lg md:text-xl text-white'>Haqqımızda</AccordionTrigger>
                                <AccordionContent className='text-white ml-5 p-3 h-auto '>
                                    <p className='text-sm sm:text-[17px]'><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Haqqımızda'}> Biz kimik? </Link></SheetClose></p>
                                    <hr className="w-full py-1 border-white/40" />
                                    <p className='text-sm sm:text-[17px]'><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Haqqımızda'} >Missiya və vizyon</Link></SheetClose></p>
                                    <hr className="w-full py-1 border-white/40" />
                                    <p className='text-sm sm:text-[17px]'><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Haqqımızda'} >Siyasətlərimiz</Link></SheetClose></p>
                                </AccordionContent>
                            </AccordionItem>
                            <hr className="w-full border-white/40 my-2" />
                            <AccordionItem value="item-2" className=''>
                                <AccordionTrigger iconClassName="!text-white" className='!text-lg !md:text-xl text-white'>Təlimlərimiz</AccordionTrigger>
                                <AccordionContent className='text-white !ml-5 !p-3 h-auto text-sm sm:text-[17px]'>
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Təlimlər'} >Fərdlərə təlimlərimiz</Link></SheetClose></p>
                                    <hr className="w-full py-1 border-white/40" />
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Təlimlər'}>Korporativ təlimlər</Link></SheetClose></p>
                                </AccordionContent>
                            </AccordionItem>
                            <hr className="w-full border-white/40 my-2" />
                            <AccordionItem value="item-3">
                                <AccordionTrigger iconClassName="!text-white" className='!text-lg md:text-xl text-white'>Təlimçilərimiz</AccordionTrigger>
                                <AccordionContent className='text-white ml-5 p-1 text-sm sm:text-[17px]'>
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Təlimçilər'}> Təlimçilər haqqında məlumat</Link></SheetClose></p>
                                </AccordionContent>
                            </AccordionItem>
                            <hr className="w-full border-white/40 my-2" />
                            <AccordionItem value="item-4">
                                <AccordionTrigger iconClassName="!text-white" className='!text-lg md:text-xl text-white'>Tələbələrimiz</AccordionTrigger>
                                <AccordionContent className='text-white hover:text-white h-auto ml-5 p-3 text-sm sm:text-[17px]'>
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Tələbələr'}> Sertifikat alan tələbələrin siyahısı</Link></SheetClose></p>
                                    <hr className="w-full py-1 border-white/40" />
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Tələbələr'}> Sertifikat imkanı (QR təsdiq/endirmə)</Link></SheetClose></p>
                                </AccordionContent>
                            </AccordionItem>
                            <hr className="w-full border-white/40 my-2" />
                            <AccordionItem value="item-5">
                                <AccordionTrigger iconClassName="!text-white" className='!text-lg md:text-xl text-white'>Bloq</AccordionTrigger>
                                <AccordionContent className='text-white ml-5 p-1 text-sm sm:text-[17px]'>
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Bloglar'}> CEO dostu məqalələr</Link></SheetClose></p>
                                </AccordionContent>
                            </AccordionItem>
                            <hr className="w-full border-white/40  my-2 " />
                            <AccordionItem value="item-6">
                                <AccordionTrigger iconClassName="!text-white" className='!text-lg md:text-xl text-white'>Əlaqə</AccordionTrigger>
                                <AccordionContent className='text-white ml-5 p-1 text-sm sm:text-[17px]'>
                                    <p className=''><SheetClose asChild><Link className='!no-underline text-white hover:!text-blue-300 !font-sanfrancisco ' to={'/Əlaqə'} > Əlaqə formu</Link></SheetClose></p>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </SheetDescription>
                </SheetHeader>
                <div className="grid flex-1 auto-rows-min gap-6 px-4">
                    <div className="grid gap-3">
                    </div>
                    <div className="grid gap-3">
                    </div>
                </div>

            </SheetContent>
        </Sheet>
    )
}

export default MenuBar