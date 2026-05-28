import { AlertTriangle, Network, TrendingUp, Rocket, ArrowRight } from 'lucide-react';

export default function Summary() {
  return (
    <div className="max-w-container-max mx-auto px-gutter py-margin-page min-h-screen">
      {/* Executive Header */}
      <section className="max-w-3xl mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-full font-label-caps text-[10px]">Strategic Intelligence</span>
          <span className="text-outline text-[10px] font-medium uppercase tracking-widest">Report Ref: DX-2024-08</span>
        </div>
        <h1 className="text-h1 text-on-surface mb-6 font-display">Summary (Executive Brief).</h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
          A high-level overview of the recent lung cancer data integration initiative and the resulting laboratory partnership ecosystem.
        </p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Point 1: WHAT HAPPENED */}
        <div className="md:col-span-7 bg-white border border-outline-variant p-8 flex flex-col justify-between min-h-[320px] group hover:border-on-primary-container transition-all">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="font-label-caps text-[10px] text-error bg-error-container/30 px-3 py-1 rounded">Problem Phase</span>
              <AlertTriangle className="text-error" size={24} />
            </div>
            <h2 className="text-h2 mb-4 font-display">WHAT HAPPENED</h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              We identified a critical underutilization of our proprietary lung cancer datasets. Valuable clinical insights remained siloed within internal systems, limiting the impact of our longitudinal research and diagnostic potential.
            </p>
          </div>
          <div className="mt-8">
            <div className="w-full h-1 bg-surface-container-low overflow-hidden">
              <div className="w-1/4 h-full bg-error"></div>
            </div>
          </div>
        </div>

        {/* Visual Asset 1 */}
        <div className="md:col-span-5 bg-surface-container-lowest border border-outline-variant relative overflow-hidden h-[320px]">
          <img 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGzctNLOUmTOG4E300EnRkwo1_bIRczPmOWBAb5wELiVq0DDWpvriAw6VKIrNzOLAt93pS9ZwV2EUu4_tuNKy6Jvm-kZwhuBbbmmYMAPktN25gzgXdGOr_PFgHpxeaMnefoaDW4FAWjAf1hGrkCwoGZwXmv1XJHHMcRsDb5M8AUe2ZT2n_hfxubu7wQNEIA93i7BCfXjOofj8SOUH2BcNKUDkyhMKiQKdwOjyc7r_WD9AogKjid8xNtSFjVnwA7DPw_jS6ooUcSj8" 
            alt="Laboratory data monitor"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        {/* Point 2: WHAT WE DID */}
        <div className="md:col-span-5 bg-white border border-outline-variant p-8 flex flex-col justify-between min-h-[320px] group hover:border-on-primary-container transition-all">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="font-label-caps text-[10px] text-on-primary-container bg-surface-container px-3 py-1 rounded">Intervention</span>
              <Network className="text-primary" size={24} />
            </div>
            <h2 className="text-h2 mb-4 font-display">WHAT WE DID</h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              We executed a secure data-sharing protocol with key partner labs. By establishing an interoperable exchange framework, we transformed static data into an active asset for the broader scientific community.
            </p>
          </div>
          <div className="mt-8">
            <div className="w-full h-1 bg-surface-container-low overflow-hidden">
              <div className="w-2/4 h-full bg-on-primary-container"></div>
            </div>
          </div>
        </div>

        {/* Point 3: WHAT CHANGED */}
        <div className="md:col-span-7 bg-white border border-outline-variant p-8 flex flex-col justify-between min-h-[320px] group hover:border-on-primary-container transition-all">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="font-label-caps text-[10px] text-on-tertiary-container bg-tertiary-fixed px-3 py-1 rounded">Outcomes</span>
              <TrendingUp className="text-on-tertiary-container" size={24} />
            </div>
            <h2 className="text-h2 mb-4 font-display">WHAT CHANGED</h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              Value creation is accelerating. Partners are actively leveraging the shared lung cancer data to refine therapeutic targeting. The ecosystem has shifted from passive storage to a dynamic, value-generating network of diagnostic labs.
            </p>
          </div>
          <div className="mt-8">
            <div className="w-full h-1 bg-surface-container-low overflow-hidden">
              <div className="w-3/4 h-full bg-on-tertiary-container"></div>
            </div>
          </div>
        </div>

        {/* Point 4: WHAT NEXT */}
        <div className="md:col-span-12 bg-primary-container text-on-primary p-12 border border-outline-variant flex flex-col md:flex-row items-center gap-12 group transition-all">
          <div className="md:w-1/3">
            <div className="flex items-center gap-2 mb-6">
              <Rocket className="text-surface-tint" size={20} />
              <span className="font-label-caps text-surface-tint tracking-[0.2em] text-[10px]">Scale Up</span>
            </div>
            <h2 className="text-h1 text-white mb-2 font-display">WHAT NEXT</h2>
          </div>
          <div className="md:w-2/3 border-l md:border-l-0 md:border-t border-surface-tint/30 pt-8 md:pt-0 md:pl-0 pl-8 relative md:mt-0 mt-8">
            <div className="hidden md:block absolute -top-[5px] left-0 w-2 h-2 rounded-full bg-surface-tint"></div>
            <p className="text-body-lg text-slate-300 leading-relaxed mb-6">
              The success of the pilot demonstrates a repeatable model. We are now preparing to expand data access to an additional tier of international partner labs, maximizing both scientific impact and commercial data valuation.
            </p>
            <button className="bg-white text-on-primary-fixed font-semibold px-8 py-4 rounded hover:bg-slate-200 transition-all flex items-center gap-3">
              Review Expansion Roadmap
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <section className="mt-20 flex flex-col gap-8 border-t border-outline-variant pt-8 pb-12 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="w-full min-w-0 flex-1 md:max-w-3xl">
          <h4 className="mb-2 font-label-caps text-outline">Strategic Note</h4>
          <p className="max-w-2xl text-sm leading-relaxed text-secondary italic md:text-base">
            This brief is prepared for immediate executive review. All metrics regarding data utilization and partner lab engagement are derived from the Q3 Laboratory Intelligence Audit.
          </p>
        </div>
        <div className="flex shrink-0 gap-4 md:gap-6">
          <div className="flex flex-col items-start md:items-end">
            <span className="font-label-caps text-[10px] tracking-wider text-outline">
              Author
            </span>
            <span className="font-semibold text-on-surface">Data Strategy Office</span>
          </div>
          <div className="h-10 w-px shrink-0 bg-outline-variant" aria-hidden />
          <div className="flex flex-col items-start md:items-end">
            <span className="font-label-caps text-[10px] tracking-wider text-outline">
              Approved
            </span>
            <span className="font-semibold text-on-surface">24 Oct 2024</span>
          </div>
        </div>
      </section>
    </div>
  );
}
