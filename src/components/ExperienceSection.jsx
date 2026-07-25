"use client"
import React, {useState, useRef} from 'react'
import ExperienceCard from './ExpCard'
import ExpData from '@/data/ExperienceData'
import { motion, useInView} from "framer-motion"

const ExperienceSection = () => {  
  const ref = useRef(null);
  const isInView = useInView(ref, {once:true});
  const cardVariants ={
    initial: { y:50, opacity:0},
    animate : { y:0, opacity:1},
  };

  return (
    <section id="experience">
        <h2 className='text-center text-4xl font-bold text-white mt-10 mb-2'>Work Experience</h2>
        <ul className='space-y-[15px]' ref={ref} >
            {ExpData.map((Exp, index)=>
            <motion.li variants={cardVariants} 
            initial="initial" 
            animate={isInView? "animate":"initial"} 
            key={index} 
            transition={{duration:0.3, delay:index*0.2}}>
                <ExperienceCard 
                  key={Exp.id} 
                  title={Exp.title} 
                  description={Exp.description} 
                  company={Exp.company} 
                  duration={Exp.duration}
                  imgUrl={Exp.imgUrl}/>
              </motion.li>)}
        </ul>

    <div className='flex flex-col mt-5'>
      <h3 className='text-center text-4xl font-bold text-white mt-10 mb-2'>Professional Impact</h3>
      <div className='flex flex-row items-center justify-center gap-20 flex-wrap mt-6'>
        <div className='space-y-2 flex flex-col items-center outline-gray-500 outline-2 bg-purple-500 px-5 py-3 rounded-xl hover:outline-white hover:outline-2 shadow-2xl'>
          <p className='font-bold text-lg'>No. of projects</p>
          <p className='font-bold text-6xl'>1</p>
        </div>
        <div className='space-y-2 flex flex-col items-center outline-gray-500 outline-2 bg-purple-500 px-5 py-3 rounded-xl hover:outline-white hover:outline-2 shadow-2xl'>
          <p className='font-bold text-lg'>No. of users</p>
          <p className='font-bold text-6xl'>126</p>
        </div>
      </div>        

    </div>
    </section>
  )
}

export default ExperienceSection