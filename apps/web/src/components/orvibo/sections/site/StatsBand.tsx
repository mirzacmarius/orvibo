/** Four figures under the home hero, on white. */
export function StatsBand({
  stats,
  label,
}: {
  stats: { value: string; label: string }[];
  label: string;
}) {
  return (
    <section aria-label={label} className="border-b border-ov-line bg-white">
      <dl className="ov-wrap grid grid-cols-2 py-[clamp(18px,2.4vw,30px)] min-[761px]:grid-cols-4">
        {stats.map((stat) => (
          <div
            className="flex flex-col-reverse justify-end pr-[20px] pt-[16px] min-[761px]:pt-0"
            key={stat.label}
          >
            <dt className="mt-[8px] text-[13.5px] leading-[1.4] text-ov-muted">
              {stat.label}
            </dt>
            <dd className="text-[clamp(28px,2.8vw,42px)] font-normal leading-[1.05] tracking-[-0.03em] text-ov-ink">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
