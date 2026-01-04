'use client'
import React from 'react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import messages from "@/messages.json"
const home = () => {
  const getFullYear = () => {
  return new Date().getFullYear();
};

  return (
     <>
     <main className='  flex flex-col items-center justify-center px-4 md:px-24 py-12'>
      <section className='text-center mb-8 md:mb-12'>
        <h1 className='text-3xl md:text-5xl font-bold'>Dive into the World of Anonymous Conversations</h1>
        <p className='mt-3 md:mt-4 text-base md:text-lg'>Explore Mystery Messages - Where Your Identity ramians a secret </p>

      </section>
       <Carousel
       plugins={[Autoplay({delay:2000})]}
       className="w-full   max-w-xs">
      <CarouselContent>
        {
          messages.map((message, index)=>(
             <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardHeader>
                  {message.title}
                </CardHeader>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-2xl font-semibold">{message.content}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
          ))
        }
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>

     </main>
     <footer className="bg-white text-black py-6">
  <div className="max-w-6xl mx-auto px-4 flex items-center justify-center gap-4">

     

    <p className="text-sm text-gray-400">{`© ${getFullYear()} MessageBox. All rights reserved.`}</p>
  </div>
</footer>

     </>
  )
}

export default home