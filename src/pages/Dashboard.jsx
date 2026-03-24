import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { 
  HiOutlineCode, 
  HiOutlineChip, 
  HiOutlineUserGroup, 
  HiOutlineLightningBolt,
  HiOutlineGlobeAlt
} from 'react-icons/hi';
import { useAppContext } from '../context/AppContext';

const Dashboard = ({ topics, onSelectTopic }) => {
  const { progress } = useAppContext();

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Html5': return <HiOutlineGlobeAlt className="w-8 h-8 text-orange-500" />;
      case 'Css3': return <HiOutlineCode className="w-8 h-8 text-blue-500" />;
      case 'Javascript': return <HiOutlineLightningBolt className="w-8 h-8 text-yellow-500" />;
      case 'React': return <HiOutlineChip className="w-8 h-8 text-cyan-500" />;
      case 'Users': return <HiOutlineUserGroup className="w-8 h-8 text-purple-500" />;
      default: return <HiOutlineCode className="w-8 h-8 text-primary-500" />;
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">
          Revise <span className="text-primary-500">Fast.</span> Master <span className="text-indigo-500">Frontend.</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">
          Choose a module to start your active recall session. Learn through structured Q&A.
        </p>
      </header>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {topics.map((topic) => {
          const completedCount = progress[topic.id]?.length || 0;
          const totalCount = topic.questions.length;
          const percentage = Math.round((completedCount / totalCount) * 100);

          return (
            <motion.div key={topic.id} variants={item}>
              <Card 
                onClick={() => onSelectTopic(topic)}
                className="h-full flex flex-col justify-between border-b-4 border-b-transparent hover:border-b-primary-500"
              >
                <div>
                  <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl w-fit shadow-inner">
                    {getIcon(topic.icon)}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{topic.title}</h3>
                  <div className="flex gap-2 mb-4">
                    <Badge variant="slate">{totalCount} Questions</Badge>
                    {percentage > 0 && (
                      <Badge variant={percentage === 100 ? "success" : "primary"}>
                        {percentage}% Done
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary-500 to-indigo-500"
                    />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {completedCount} of {totalCount} mastered
                  </span>
                </div>
              </Card>
            </motion.div>
          );
        })}

        {/* HR Questions now handled by map if in topics.json */}
      </motion.div>
    </div>
  );
};

export default Dashboard;
