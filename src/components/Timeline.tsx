import React from 'react';

interface TimelineEntry {
  date: string;
  content: string;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

const Timeline: React.FC<TimelineProps> = ({ entries }) => {
  return (
    <div className="timeline">
      {entries.map((entry, index) => (
        <div key={index} className="flex mb-8">
          <div className="flex items-center">
            <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-white">
              {index + 1}
            </div>
          </div>
          <div className="ml-4">
            <div className="text-gray-700 font-semibold">{entry.date}</div>
            <div className="text-gray-600">{entry.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;