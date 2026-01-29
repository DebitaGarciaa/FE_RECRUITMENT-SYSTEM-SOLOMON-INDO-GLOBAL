"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
  data: { date: string; count: number }[]; 
  onChartClick?: (payload: { date: string; count: number }) => void;
  title?: string;
}

export function ApplicationsTrendChart({ data, onChartClick, title }: Props) {
  const totalApplicants = data.reduce((acc, curr) => acc + curr.count, 0);

  const handleClick = (state: any) => {
    if (state && state.activePayload && state.activePayload.length > 0 && onChartClick) {
      const payload = state.activePayload[0].payload;
      onChartClick(payload);
    }
  };

  return (
    <Card className="border-none shadow-sm h-full flex flex-col cursor-pointer hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>{title || "Applications Trend"}</CardTitle>
        <CardDescription>
          Click on any point to <strong className="text-blue-600">drill down</strong> & see details.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1 min-h-[250px] pl-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            onClick={handleClick}
          >
            <defs>
              <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
            
            {}
            <XAxis 
              dataKey="date" 
              tickLine={false} 
              axisLine={false} 
              tickMargin={10} 
              padding={{ left: 20, right: 20 }} 
              className="text-xs font-bold text-slate-500"
            />
            
            <YAxis hide />
            
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              cursor={{ stroke: '#2563eb', strokeWidth: 1, strokeDasharray: '5 5' }}
            />
            
            <Area
              type="monotone"
              dataKey="count"
              stroke="#2563eb"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorApps)"
              activeDot={{ r: 6, strokeWidth: 0, fill: "#1e40af", onClick: handleClick, cursor: 'pointer' }} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
      
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium text-green-600">
              Total {totalApplicants} applicants <TrendingUp className="h-4 w-4" />
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}