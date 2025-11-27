'use client';

import * as React from 'react';
import { 
  Briefcase, 
  UserCheck, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  FileText,
  Plus,
  Download,
  ChevronDown,
  Check,
  X
} from 'lucide-react';

import { 
  Area, 
  AreaChart, 
  CartesianGrid, 
  XAxis, 
  Tooltip,
  ResponsiveContainer,
  TooltipProps
} from "recharts";

// --- 1. MOCK UTILITIES & HOOKS (Agar preview berjalan) ---
const useRouter = () => ({
  push: (url: string) => console.log(`Navigating to: ${url}`)
});

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

// --- 2. UI COMPONENTS (Simulasi Shadcn UI agar Single File) ---

// Button
const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'ghost' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm", // Biru sesuai request
      outline: "border border-slate-200 bg-white hover:bg-slate-50 text-slate-700",
      ghost: "hover:bg-slate-100 text-slate-700"
    };
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

// Label
const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)}
      {...props}
    />
  )
);
Label.displayName = "Label";

// Card
const Card = ({ className, children }: { className?: string, children: React.ReactNode }) => (
  <div className={cn("bg-white rounded-xl border border-slate-100 shadow-sm", className)}>
    {children}
  </div>
);
const CardContent = ({ className, children }: { className?: string, children: React.ReactNode }) => (
  <div className={className}>
    {children}
  </div>
);

// Badge
const Badge = ({ className, variant = "default", children }: { className?: string, variant?: "default" | "outline", children: React.ReactNode }) => {
  return (
    <div className={cn("inline-flex items-center border rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", className)}>
      {children}
    </div>
  );
};

// Dialog / Modal
const Dialog = ({ open, onOpenChange, children }: { open: boolean; onOpenChange: (open: boolean) => void; children: React.ReactNode }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" 
        onClick={() => onOpenChange(false)} 
      />
      <div className="relative z-50 w-full max-w-lg mx-4 animate-in zoom-in-95 duration-200">
        {children}
      </div>
    </div>
  );
};
const DialogContent = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden w-full", className)}>
    {children}
  </div>
);
const DialogHeader = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)}>
    {children}
  </div>
);
const DialogTitle = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <h2 className={cn("text-lg font-semibold leading-none tracking-tight", className)}>
    {children}
  </h2>
);
const DialogDescription = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <p className={cn("text-sm text-slate-500", className)}>
    {children}
  </p>
);

// Select
const SelectContext = React.createContext<{
  value: string;
  onValueChange: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
} | null>(null);

const Select = ({ defaultValue, onValueChange, children }: { defaultValue: string; onValueChange: (val: string) => void; children: React.ReactNode }) => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(defaultValue);

  const handleValueChange = (newValue: string) => {
    setValue(newValue);
    onValueChange(newValue);
    setOpen(false);
  };

  return (
    <SelectContext.Provider value={{ value, onValueChange: handleValueChange, open, setOpen }}>
      <div className="relative group">{children}</div>
    </SelectContext.Provider>
  );
};

const SelectTrigger = ({ className, children, id }: { className?: string; children: React.ReactNode, id?: string }) => {
  const ctx = React.useContext(SelectContext);
  if (!ctx) return null;
  
  // Close on click outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ctx.open && !(e.target as Element).closest('.relative.group')) {
        ctx.setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [ctx.open]);

  return (
    <button
      id={id}
      type="button"
      onClick={() => ctx.setOpen(!ctx.open)}
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border bg-transparent px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  );
};

const SelectValue = ({ placeholder }: { placeholder: string }) => {
  const ctx = React.useContext(SelectContext);
  return <span className="block truncate text-left">{ctx?.value ? (ctx.value.charAt(0).toUpperCase() + ctx.value.slice(1)) : placeholder}</span>; 
};

const SelectContent = ({ children }: { children: React.ReactNode }) => {
  const ctx = React.useContext(SelectContext);
  if (!ctx || !ctx.open) return null;

  return (
    <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-slate-200 bg-white text-slate-950 shadow-md animate-in fade-in-0 zoom-in-95 w-full mt-1 top-full">
      <div className="p-1">{children}</div>
    </div>
  );
};

const SelectItem = ({ value, children }: { value: string; children: React.ReactNode }) => {
  const ctx = React.useContext(SelectContext);
  if (!ctx) return null;
  const isSelected = ctx.value === value;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        ctx.onValueChange(value);
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-slate-100 focus:bg-slate-100 focus:text-slate-900 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        isSelected && "bg-slate-50"
      )}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Check className="h-4 w-4 text-slate-900" />}
      </span>
      <span className="text-slate-900">{children}</span>
    </div>
  );
};

// --- 3. SHADCN CHART IMPLEMENTATION (Local Definition) ---
// Ini mendefinisikan ulang ChartContainer agar tidak perlu import eksternal yang error

const ChartContainer = ({ config, className, children }: { config: any, className?: string, children: React.ReactNode }) => (
  <div className={className}>
    <style dangerouslySetInnerHTML={{ __html: `
      :root {
        --color-applications: ${config.applications.color};
      }
    `}} />
    <ResponsiveContainer width="100%" height="100%">
      {children as React.ReactElement}
    </ResponsiveContainer>
  </div>
);

const ChartTooltip = ({ cursor, content }: any) => {
  return <Tooltip cursor={cursor} content={content} />;
};

const ChartTooltipContent = ({ active, payload, indicator, hideLabel }: any) => {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0];
  return (
    <div className="bg-white p-2 border border-slate-200 rounded-lg shadow-sm text-xs">
      {!hideLabel && <div className="text-slate-500 mb-1">{data.name}</div>}
      <div className="flex items-center gap-2 font-bold text-slate-900">
         {indicator === 'dot' && <div className="w-2 h-2 rounded-full" style={{ background: data.fill }}></div>}
         {data.value}
      </div>
    </div>
  );
};

// Chart Component
const chartData = [
  { month: "January", applications: 186 },
  { month: "February", applications: 305 },
  { month: "March", applications: 237 },
  { month: "April", applications: 73 },
  { month: "May", applications: 209 },
  { month: "June", applications: 214 },
]

const chartConfig = {
  applications: {
    label: "Applications",
    color: "#2563eb", 
  },
}

function ApplicationsTrendChart() {
  return (
    <div className="w-full h-[300px] mt-4">
      <ChartContainer config={chartConfig} className="h-full w-full aspect-auto">
        <AreaChart
          accessibilityLayer
          data={chartData}
          margin={{ left: 12, right: 12, top: 12, bottom: 12 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" hideLabel />} />
          <Area
            dataKey="applications"
            type="linear" 
            fill="var(--color-applications)"
            fillOpacity={0.4}
            stroke="var(--color-applications)"
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}

// --- 4. MODAL COMPONENT (Inlined & Fixed) ---
// Menggabungkan modal ke sini untuk menghindari error import

function GenerateReportModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [selectedJobPost, setSelectedJobPost] = React.useState('all');
  const [selectedDateRange, setSelectedDateRange] = React.useState('30days');
  const [selectedStatus, setSelectedStatus] = React.useState('all');

  const handleGenerate = () => {
    console.log(`Generating report... Job: ${selectedJobPost}, Date: ${selectedDateRange}, Status: ${selectedStatus}`);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] p-0 gap-0 bg-white rounded-2xl shadow-xl border-0 overflow-hidden">
        
        <div className="p-8 pb-4">
          <DialogHeader className="space-y-3 text-left">
            <DialogTitle className="text-2xl font-bold text-slate-900 tracking-tight">
              Generate Recruitment Report
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-[15px] leading-normal">
              Select criteria to export applicant data as an Excel file (.xlsx).
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-8 py-2 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="job-post" className="text-sm font-semibold text-slate-700">
              Job Post
            </Label>
            <Select defaultValue={selectedJobPost} onValueChange={setSelectedJobPost}>
              <SelectTrigger id="job-post" className="h-11 w-full border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-slate-900 focus:ring-offset-0 px-3 text-slate-700">
                <SelectValue placeholder="Select Job Post" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Job Posts</SelectItem>
                <SelectItem value="frontend">Frontend Developer</SelectItem>
                <SelectItem value="backend">Backend Engineer</SelectItem>
                <SelectItem value="uiux">UI/UX Designer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date-range" className="text-sm font-semibold text-slate-700">
              Date Range
            </Label>
            <Select defaultValue={selectedDateRange} onValueChange={setSelectedDateRange}>
              <SelectTrigger id="date-range" className="h-11 w-full border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-slate-900 focus:ring-offset-0 px-3 text-slate-700">
                <SelectValue placeholder="Select Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="90days">Last 3 Months</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-sm font-semibold text-slate-700">
              Applicant Status
            </Label>
            <Select defaultValue={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger id="status" className="h-11 w-full border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-slate-900 focus:ring-offset-0 px-3 text-slate-700">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="new">New Applied</SelectItem>
                <SelectItem value="interview">Interview Stage</SelectItem>
                <SelectItem value="hired">Hired</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="p-8 pt-8 flex justify-end gap-3 bg-white">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="h-11 px-6 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 hover:text-slate-900 rounded-lg"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleGenerate}
            className="h-11 px-6 bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold rounded-lg flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Generate & Download
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  );
}

// ----------------------------------------------------------------------
// 5. MAIN DASHBOARD PAGE
// ----------------------------------------------------------------------

export default function DashboardPage() {
  const router = useRouter(); 
  const [isReportModalOpen, setIsReportModalOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-8 font-sans text-slate-900">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Recruitment KPI Hub</h1>
            <p className="text-slate-500 text-sm mt-1">Track your hiring metrics and performance</p>
          </div>
          <div className="flex gap-3">
            {/* Navigasi ke Create Job - WARNA BIRU */}
            <Button 
              onClick={() => router.push('/hr/jobs/new')} 
              className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent"
            >
              <Plus className="h-4 w-4" /> Post New Job
            </Button>
            
            {/* Tombol untuk membuka Modal Report */}
            <Button variant="outline" onClick={() => setIsReportModalOpen(true)} className="gap-2">
              <FileText className="h-4 w-4" /> Generate Report
            </Button>
          </div>
        </div>

        {/* KPI CARDS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KpiCard 
            icon={<Briefcase className="h-6 w-6 text-blue-600" />}
            iconBg="bg-blue-50"
            trend="+3 this week"
            trendType="up"
            label="Open Positions"
            value="12"
          />
          <KpiCard 
            icon={<UserCheck className="h-6 w-6 text-green-600" />}
            iconBg="bg-green-50"
            trend="+5 this month"
            trendType="up"
            label="Hired (30 Days)"
            value="12"
          />
          <KpiCard 
            icon={<Clock className="h-6 w-6 text-purple-600" />}
            iconBg="bg-purple-50"
            trend="-2 days"
            trendType="down"
            label="Avg. Recruit Time"
            value="18"
            unit="Days"
          />
        </div>

        {/* CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Area */}
          <Card className="lg:col-span-2 shadow-sm border-slate-100">
             <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-800">Applications Over Time</h3>
                </div>
                <ApplicationsTrendChart />
             </div>
          </Card>

          {/* Funnel Chart */}
          <Card className="shadow-sm border-slate-100 flex flex-col h-full">
            <div className="p-6 flex-1 flex flex-col justify-between">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Applicant Funnel</h3>
              
              {/* Simple Funnel Visualization - TEXT TOTAL DIHAPUS */}
              <div className="flex items-center justify-center flex-1 min-h-[160px]">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="35, 100" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#60a5fa" strokeWidth="3" strokeDasharray="25, 100" strokeDashoffset="-35" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#93c5fd" strokeWidth="3" strokeDasharray="20, 100" strokeDashoffset="-60" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="20, 100" strokeDashoffset="-80" />
                  </svg>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-8 space-y-3">
                 <FunnelLegend color="bg-blue-600" label="CV Review" value="35%" />
                 <FunnelLegend color="bg-blue-400" label="Test" value="25%" />
                 <FunnelLegend color="bg-blue-300" label="Interview" value="20%" />
                 <FunnelLegend color="bg-green-500" label="Hired" value="20%" />
              </div>
            </div>
          </Card>
        </div>

        {/* RECENT APPLICANTS TABLE */}
        <RecentApplicantsTable />

      </div>

      {/* ===== MODAL COMPONENT CALL ===== */}
      <GenerateReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
      />
    </div>
  );
}

// --- Helper Components ---

function KpiCard({ icon, iconBg, trend, trendType, label, value, unit }: any) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-all duration-200">
      <CardContent className="p-6 h-full flex flex-col justify-between"> 
        <div className="flex justify-between items-start">
          <div className={`p-3 rounded-xl ${iconBg}`}> 
            {icon}
          </div>
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full border ${trendType === 'up' ? 'text-green-600 bg-green-50 border-green-100' : 'text-green-600 bg-green-50 border-green-100'}`}>
            {trendType === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} 
            {trend}
          </div>
        </div>
        <div className="mt-4"> 
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3>
            {unit && <span className="text-sm font-normal text-slate-500">{unit}</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FunnelLegend({ color, label, value }: any) {
  return (
    <div className="flex justify-between items-center text-sm group">
      <div className="flex items-center gap-3">
        <span className={`w-2 h-2 rounded-full ring-2 ring-opacity-20 ${color} ring-slate-400`}></span>
        <span className="text-slate-600 font-medium">{label}</span>
      </div>
      <span className="font-bold text-slate-800">{value}</span>
    </div>
  );
}

function RecentApplicantsTable() {
  const RECENT_APPLICANTS = [
    { id: 1, name: 'Sarah Johnson', role: 'Senior Developer', date: '2024-11-15', status: 'Interview', avatarBg: 'bg-blue-600' },
    { id: 2, name: 'Michael Chen', role: 'Product Manager', date: '2024-11-14', status: 'Test', avatarBg: 'bg-blue-500' },
    { id: 3, name: 'Emily Rodriguez', role: 'UX Designer', date: '2024-11-14', status: 'CV Review', avatarBg: 'bg-blue-400' },
    { id: 4, name: 'David Kim', role: 'Marketing Lead', date: '2024-11-13', status: 'Hired', avatarBg: 'bg-blue-700' },
    { id: 5, name: 'James Wilson', role: 'Backend Engineer', date: '2024-11-12', status: 'Rejected', avatarBg: 'bg-red-600' }, 
  ];

  const getStatusColor = (status: string) => {
    if (status.includes('Interview')) return 'text-yellow-700 bg-yellow-50 border-yellow-200';
    if (status.includes('Test')) return 'text-orange-700 bg-orange-50 border-orange-200';
    if (status.includes('Review')) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (status.includes('Hired')) return 'text-green-700 bg-green-50 border-green-200';
    if (status.includes('Rejected')) return 'text-red-700 bg-red-50 border-red-200';
    return 'text-gray-700 bg-gray-50 border-gray-200';
  };

  return (
    <Card className="shadow-sm overflow-hidden border-slate-100">
      <div className="px-6 py-5 border-b border-slate-100 bg-white">
        <h3 className="text-lg font-bold text-slate-800">Recent Applicants</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50/50">
            <tr className="border-b border-slate-100">
              <th className="px-6 py-4 font-semibold text-slate-500 text-xs uppercase tracking-wider w-[30%]">Candidate Name</th>
              <th className="px-6 py-4 font-semibold text-slate-500 text-xs uppercase tracking-wider w-[25%]">Position Applied</th>
              <th className="px-6 py-4 font-semibold text-slate-500 text-xs uppercase tracking-wider w-[20%]">Applied Date</th>
              <th className="px-6 py-4 font-semibold text-slate-500 text-xs uppercase tracking-wider w-[25%]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 bg-white">
            {RECENT_APPLICANTS.map((applicant) => (
              <tr key={applicant.id} className="group hover:bg-slate-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${applicant.avatarBg} shadow-sm ring-2 ring-white`}>
                      {applicant.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-semibold text-slate-900">{applicant.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600 font-medium">{applicant.role}</td>
                <td className="px-6 py-4 text-slate-500">{applicant.date}</td>
                <td className="px-6 py-4">
                  <Badge variant="outline" className={`rounded-full px-3 py-1 text-[11px] font-semibold border ${getStatusColor(applicant.status)}`}>
                    {applicant.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}