"use client";
import React from 'react'
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import StyledPic from '../Styledpic';
import { FaLightbulb, FaCode, FaPizzaSlice, FaHiking, FaPuzzlePiece, FaChalkboardTeacher } from 'react-icons/fa';
import { useScrollSection } from '@/hooks/use-scroll-section';
import { CardSpotlight } from '../ui/card-spotlight';

const AboutMe: React.FC = () => {
  const { ref, isVisible } = useScrollSection();

  return (
    <div id="about" className="relative w-full flex flex-col sm:flex-row py-20 scroll-mt-20" ref={ref}>
      <motion.div 
      className="w-full sm:w-[70%] pr-0 sm:pr-8 mb-8 sm:mb-0"
        initial={{ opacity: 0, x: -50 }}
        animate={isVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
          <Card className="w-full bg-card text-card-foreground">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl font-bold text-primary flex items-center">
              <FaLightbulb className="mr-2" /> About Me
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm sm:text-base text-foreground space-y-4">
            <p>
            👋 Hello there! I’m Zachary Tate Martin, a Senior Full Stack Developer who thrives on building scalable, user-focused applications. My love for technology started early, and over the past 12+ years, I’ve had the privilege of delivering impactful solutions across HealthTech, E-commerce, and Retail.
            </p>
            <p>
            💻 My career journey has taken me through roles at Chewy, Nuvalence, and Function Health, where I worked on everything from patient health platforms to large-scale E-commerce systems. Along the way, I became fluent in JavaScript, TypeScript, and Python, and picked up a toolkit of frameworks like React, Angular, Vue.js, and Node.js — plus a knack for cloud-native development on AWS.
            </p>
            <p>
            🔧 What excites me most is solving complex problems with clean, efficient code. Whether it’s optimizing a database query to shave milliseconds off a response time or designing serverless pipelines that process millions of records in real time, I enjoy crafting systems that just work.
            </p>
            <p>
              When I&apos;m not crunching numbers or coding, you might find me:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>🍕 Trying out new pizza spots (still searching for the perfect slice)</li>
              <li>🥾 Hitting a hiking trail somewhere off the beaten path</li>
              <li>🧩 Tackling puzzles and brainteasers that keep me sharp</li>
            </ul>
            <p>
            At present, I’m diving deeper into system design and cloud engineering, with an eye toward blending performance, scalability, and security. I believe in lifelong learning and continuous improvement — technology evolves, and I love evolving with it. After all, isn’t making life simpler with smart solutions what makes this journey so rewarding?
            </p>
          </CardContent>
        </Card>
      </motion.div>
      <motion.div 
        className="w-full sm:w-[30%] flex justify-center items-center"
        initial={{ opacity: 0, x: 50 }}
        animate={isVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className='w-full max-w-[250px] aspect-square'>
          <StyledPic />
        </div>
      </motion.div>
    </div>
  )
}

export default AboutMe
