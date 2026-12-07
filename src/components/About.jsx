import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'

import { styles } from '../styles'
import { services } from '../constants'
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc'

const ServiceCard = ({ index, title, icon }) => {
  return (
   <Tilt className="xs:w-[250px] w-full">
    <motion.div variants={fadeIn("right", "spring", 0.5 * index, 0.75)} className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
      <div options={{
        max: 45,
        scale: 1,
        speed: 450
      }} className='rounded-[20px] bg-tertiary py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>
        <img src={icon} alt={title} className='object-contain w-16 h-16'/>
        <h3 className="font-bold text-center text-white text-[20px]">{title}</h3>
      </div>
    </motion.div>
   </Tilt>
  )
}

const About = () => {
  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview</h2>
    </motion.div>
    <motion.p variants={fadeIn("", "", 0.1, 1)} className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'>
      Software Engineer with 4+ years of experience delivering scalable web and mobile applications. Strong backend expertise (FastAPI, Node.js, Laravel) with solid frontend knowledge (React, Vue, Next.js). Skilled in DevOps, CI/CD pipelines, and cloud deployment. Experienced in API development, system optimization, and secure application design. At Silfrica (Co-Founder, exited 2025), I secured the TEF 2024 grant and contributed to scaling production applications. Active contributor to Web3 and open-source projects.
    </motion.p>
    <div className="flex flex-wrap gap-10 mt-20">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service}/>
      ))}
    </div>
    </>
  )
}

export default SectionWrapper(About, "about")
