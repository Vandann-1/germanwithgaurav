import { Star, Clock, Users, Award } from "lucide-react";

export function TrustCredibility() {
  return (
    <section className="py-8 sm:py-10 bg-white border-b-2 border-[#fde68a]" aria-label="Academy Credibility and Verification">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-center">
          
          {/* Item 1 */}
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#fffdf7] border border-[#fde68a]/70">
            <div className="w-11 h-11 rounded-xl bg-[#fef2f2] border border-[#fecaca] flex items-center justify-center shrink-0 text-[#dc2626]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-black text-[#111111] tracking-tight">19+ Years</p>
              <p className="text-xs text-[#4b5563] font-medium">Teaching Excellence</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#fffdf7] border border-[#fde68a]/70">
            <div className="w-11 h-11 rounded-xl bg-[#fef9c3] border border-[#fde047] flex items-center justify-center shrink-0 text-[#b45309]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-black text-[#111111] tracking-tight">5–7 Students</p>
              <p className="text-xs text-[#4b5563] font-medium">Strict Batch Maximum</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#fffdf7] border border-[#fde68a]/70">
            <div className="w-11 h-11 rounded-xl bg-[#fef2f2] border border-[#fecaca] flex items-center justify-center shrink-0 text-[#dc2626]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-black text-[#111111] tracking-tight">100+ Hours</p>
              <p className="text-xs text-[#4b5563] font-medium">Live Teaching / Level</p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#fffdf7] border border-[#fde68a]/70">
            <div className="w-11 h-11 rounded-xl bg-[#fef9c3] border border-[#fde047] flex items-center justify-center shrink-0 text-[#eab308]">
              <Star className="w-5 h-5 fill-[#ffcc00]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-lg sm:text-2xl font-black text-[#111111] tracking-tight">5.0</span>
                <span className="text-xs font-bold text-[#eab308]">★★★★★</span>
              </div>
              <p className="text-xs text-[#4b5563] font-medium">158 Verified Reviews</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
