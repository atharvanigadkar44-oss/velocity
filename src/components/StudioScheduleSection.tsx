import { useMemo } from 'react';
import { motion } from 'motion/react';
import { generateWeeklySchedule } from '../data/schedule';
import SectionEyebrow from './SectionEyebrow';

export default function StudioScheduleSection() {
  const rows = useMemo(() => generateWeeklySchedule(), []);

  return (
    <section id="schedule" className="studio-section bg-[#111315]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow label="BAY AVAILABILITY" />
            <h2 className="section-heading text-[#F5F2EC]">
              THIS WEEK IN THE STUDIO.
            </h2>
          </div>
          <span className="font-mono-data text-[14px] text-[#A5A5A0]">
            Sample availability
          </span>
        </div>

        <div className="w-full overflow-x-auto border-t border-[rgba(255,255,255,0.10)]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.10)] font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#C6A878]">
                <th scope="col" className="py-4 pr-4 font-medium">
                  Day
                </th>
                <th scope="col" className="py-4 px-4 font-medium">
                  Date
                </th>
                <th scope="col" className="py-4 px-4 font-medium">
                  Bay status
                </th>
                <th scope="col" className="hidden md:table-cell py-4 pl-4 font-medium">
                  Suggested service
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => {
                const statusColor =
                  row.bayStatus === 'Available'
                    ? 'text-[#C6A878]'
                    : row.bayStatus === '1 bay left'
                      ? 'text-[#F5F2EC]'
                      : 'text-[#A5A5A0]';

                return (
                  <motion.tr
                    key={row.isoDate}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                    className="border-b border-[rgba(255,255,255,0.10)] transition-colors hover:bg-[#17191B]"
                  >
                    <td className="py-4 pr-4 font-mono-data text-[15px] uppercase text-[#F5F2EC]">
                      {row.day}
                    </td>
                    <td className="py-4 px-4 font-mono-data text-[15px] text-[#A5A5A0]">
                      {row.date}
                    </td>
                    <td className={`py-4 px-4 font-mono-data text-[15px] ${statusColor}`}>
                      {row.bayStatus}
                    </td>
                    <td className="hidden md:table-cell py-4 pl-4 text-[16px] text-[#A5A5A0]">
                      {row.suggestedService}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
