import { ArrowRight, Beaker, ChevronRight } from 'lucide-react';

export default function StrategicFocus() {
  return (
    <div className="max-w-container-max mx-auto px-gutter py-margin-page min-h-screen">
      {/* Hero Section */}
      <section className="mb-stack-lg">
        <h1 className="text-display text-on-surface mb-stack-sm font-display">What needs attention.</h1>
        <p className="text-body-lg text-secondary max-w-2xl leading-relaxed">
          A curated overview of strategic focus areas and operational bottlenecks requiring executive oversight.
        </p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Urgent Issue */}
        <div className="md:col-span-8 bg-white border border-on-error shadow-[0px_10px_30px_rgba(186,26,26,0.08)] rounded-lg p-gutter relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="absolute top-0 right-0 p-gutter">
            <span className="font-label-caps text-[10px] bg-error-container text-on-error-container px-3 py-1 rounded-full">High Impact • Urgent</span>
          </div>
          <div className="mt-8">
            <h2 className="text-h2 text-on-surface mb-stack-sm leading-tight font-display">Lung cancer data not being used fully</h2>
            <p className="text-body-lg text-secondary max-w-lg mb-stack-md leading-relaxed">
              Our internal diagnostic datasets represent a significant competitive advantage. Current latency in processing prevents external strategic integration.
            </p>
            <button className="bg-primary text-on-primary font-bold py-4 px-12 rounded hover:opacity-80 transition-opacity flex items-center gap-2">
              Understand
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="mt-stack-lg border-t border-slate-100 pt-stack-sm flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-surface-container-high border-2 border-white flex items-center justify-center text-[10px] font-bold">DR</div>
              <div className="w-8 h-8 rounded-full bg-primary-fixed border-2 border-white flex items-center justify-center text-[10px] font-bold">LS</div>
            </div>
            <span className="text-[12px] text-outline font-medium uppercase tracking-widest">Priority Node 01</span>
          </div>
        </div>

        {/* Small Cards */}
        <div className="md:col-span-4 space-y-gutter">
          <div className="bg-white border border-outline-variant rounded-lg p-gutter hover:border-primary transition-colors cursor-pointer group">
            <div className="mb-stack-sm flex justify-between items-start">
              <span className="font-label-caps text-[10px] bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded">Medium Impact</span>
              <ChevronRight className="text-outline group-hover:text-primary transition-colors" size={16} />
            </div>
            <h3 className="text-h2 text-[20px] text-on-surface mb-2 font-display">Breast cancer reports taking too long</h3>
            <p className="text-secondary text-body-md leading-relaxed">Cycle times have increased by 14% over the last quarter due to review backlogs.</p>
          </div>
          <div className="bg-white border border-outline-variant rounded-lg p-gutter hover:border-primary transition-colors cursor-pointer group">
            <div className="mb-stack-sm flex justify-between items-start">
              <span className="font-label-caps text-[10px] bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded">Medium Impact</span>
              <ChevronRight className="text-outline group-hover:text-primary transition-colors" size={16} />
            </div>
            <h3 className="text-h2 text-[20px] text-on-surface mb-2 font-display">Some lab capacity is underused</h3>
            <p className="text-secondary text-body-md leading-relaxed">Facility B-4 currently operating at 62% efficiency during evening shifts.</p>
          </div>
        </div>

        {/* Wide Bottom Card */}
        <div className="md:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter flex flex-col md:flex-row md:items-center justify-between gap-gutter">
          <div className="flex items-center gap-stack-sm">
            <div className="w-12 h-12 bg-surface-container flex items-center justify-center rounded-full">
              <Beaker className="text-on-surface" size={24} />
            </div>
            <div>
              <div className="mb-1">
                <span className="font-label-caps text-[10px] bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded">Low Impact</span>
              </div>
              <h3 className="text-h2 text-[18px] text-on-surface font-display">Research insights not being shared externally</h3>
            </div>
          </div>
          <div className="flex items-center gap-stack-md">
            <p className="text-secondary text-right hidden lg:block max-w-xs text-sm leading-relaxed">
              Opportunity for increased brand authority through peer-reviewed publication of non-sensitive findings.
            </p>
            <button className="border border-outline py-2 px-6 rounded font-bold hover:bg-surface-container transition-colors">Review Insights</button>
          </div>
        </div>
      </div>

      {/* Decision Path */}
      <div className="mt-margin-page pt-margin-page border-t border-outline-variant">
        <h4 className="font-label-caps text-outline mb-stack-md uppercase tracking-wider text-[10px]">Current Decision Path</h4>
        <div className="flex items-center gap-0 overflow-x-auto pb-4">
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-emerald-700"></div>
            <div className="h-12 w-[1px] bg-emerald-700"></div>
          </div>
          <div className="pb-12 ml-4 flex-shrink-0">
            <p className="font-bold text-on-surface text-sm">Dataset Identification</p>
            <p className="text-xs text-secondary">Completed Aug 12</p>
          </div>
          <div className="hidden md:block flex-grow h-[1px] bg-slate-200 mx-8 mt-[-48px]"></div>
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full border-2 border-emerald-700 bg-white"></div>
            <div className="h-12 w-[1px] bg-slate-200"></div>
          </div>
          <div className="pb-12 ml-4 flex-shrink-0">
            <p className="font-bold text-on-surface text-sm">Processing Optimization</p>
            <p className="text-xs text-secondary">In Progress</p>
          </div>
          <div className="hidden md:block flex-grow h-[1px] bg-slate-200 mx-8 mt-[-48px]"></div>
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-slate-200"></div>
            <div className="h-12 w-[1px] bg-transparent"></div>
          </div>
          <div className="pb-12 ml-4 flex-shrink-0">
            <p className="font-bold text-slate-300 text-sm">External Integration</p>
            <p className="text-xs text-slate-300">Planned Q4</p>
          </div>
        </div>
      </div>
    </div>
  );
}
