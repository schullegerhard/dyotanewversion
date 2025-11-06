import { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  iconBgColor: string;
  chartPath: string;
  gradientId: string;
  strokeColor: string;
}

export const StatsCard = ({
  title,
  value,
  icon,
  iconBgColor,
  chartPath,
  gradientId,
  strokeColor,
}: StatsCardProps) => {
  return (
    <div className="p-3 lg:p-4 rounded-lg shadow-md bg-background border border-border">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="p-2 rounded-[10px] bg-gradient-to-r from-[#B8D4FF] to-[#3B82F6] text-white shadow-[0_1px_2px_0_#B8C1E6_inset,0_0.707px_0.707px_-0.583px_rgba(46,64,128,0.35),0_1.807px_1.807px_-1.167px_rgba(46,64,128,0.34),0_3.622px_3.622px_-1.75px_rgba(46,64,128,0.33),0_6.866px_6.866px_-2.333px_rgba(46,64,128,0.30),0_13.647px_13.647px_-2.917px_rgba(46,64,128,0.26),0_30px_30px_-3.5px_rgba(46,64,128,0.15)] hover:opacity-90 transition-opacity">
          {icon}
        </div>
      </div>
      <div className="mt-3 h-10">
        <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={chartPath} fill={`url(#${gradientId})`} stroke="none" />
          <path d={chartPath.split(' V ')[0]} fill="none" stroke={strokeColor} strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
};
