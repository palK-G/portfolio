// components/SkillsGrid.tsx
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaDatabase, FaChartBar, FaCode, FaReact, FaJs, FaNodeJs, FaGithub, FaAngular, FaJava, FaPhp, FaDocker, FaVuejs, FaLaravel, FaAws, FaGitlab } from 'react-icons/fa';

const SkillsGrid = () => {
  const skills = useMemo(() => [
    { icon: <FaJs />, name: 'JavaScript' },
    { icon: <FaPhp />, name: 'PHP' },
    { icon: <FaJava />, name: 'Java' },
    { icon: <FaPython />, name: 'Python' },
    { icon: <FaNodeJs />, name: 'Node.js' },
    { icon: <FaReact />, name: 'React' },
    { icon: <FaAngular />, name: 'Angular' },
    { icon: <FaVuejs />, name: 'Vue' },
    { icon: <FaLaravel />, name: 'Laravel' },
    { icon: <FaAws />, name: 'AWS' },
    { icon: <FaDocker />, name: 'Docker' },
    { icon: <FaDatabase />, name: 'SQL' },
    { icon: <FaChartBar />, name: 'Power BI' },
    { icon: <FaCode />, name: 'Data Viz' },
    { icon: <FaGithub />, name: 'Git' },
    { icon: <FaGitlab />, name: 'Gitlab' },
  ], []);

  const skillVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * i,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-4 gap-2 sm:gap-4 mb-8 -mx-2 sm:mx-0"
    >
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          custom={index}
          variants={skillVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          className="bg-card text-card-foreground rounded-lg p-2 sm:p-3 text-center flex flex-col items-center justify-center"
        >
          <div className="text-2xl sm:text-3xl mb-1 text-primary">{skill.icon}</div>
          <p className="text-xs sm:text-sm font-medium">{skill.name}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SkillsGrid;
